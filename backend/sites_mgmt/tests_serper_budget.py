"""Integration tests use a disposable DB and never issue a real Serper request."""
import io
import json
import os
from concurrent.futures import ThreadPoolExecutor
from datetime import date
from pathlib import Path
from threading import Barrier
from unittest import skipUnless
from unittest.mock import Mock, patch

from django.core.management import call_command
from django.db import connection, connections, transaction
from django.test import SimpleTestCase, TransactionTestCase

from . import serper_budget as budget
from .models import SerperDebit, SerperPeriod


class Limits(SimpleTestCase):
    def test_limits(self):
        for day, cap in [
            ("2026-12-26", 2960), ("2027-01-23", 2960), ("2027-01-24", 2960),
            ("2027-02-23", 2960), ("2027-02-24", 2250), ("2027-03-01", 1385),
            ("2027-04-01", 1558),
        ]:
            self.assertEqual(budget.envelope(date.fromisoformat(day))[1], cap)
        self.assertEqual(budget.ceiling("maps", {}), 3)
        self.assertEqual(budget.ceiling("search", {"num": 100}), 10)
        for endpoint, payload in (("unknown", {}), ("search", []), ("search", {"num": True})):
            with self.assertRaises(budget.BudgetError):
                budget.ceiling(endpoint, payload)

    def test_all_gridar_clients_go_through_one_gateway(self):
        base = Path(__file__).parent
        count = 0
        for path in base.rglob("*.py"):
            if path.name.startswith("test") or path.name == "serper_budget.py":
                continue
            src = path.read_text(encoding="utf-8")
            self.assertNotIn("google.serper.dev", src, str(path))
            count += src.count("serper_budget.post(")
        self.assertGreaterEqual(count, 29)


class Ledger(TransactionTestCase):
    def setUp(self):
        reader = patch("requests.get")
        self.balance = reader.start()
        self.addCleanup(reader.stop)
        self.balance.return_value.status_code = 200
        self.balance.return_value.json.return_value = {"balance":40549}
        for mocked in (
            patch.dict(os.environ, SERPER_API_KEY="test-only"),
            patch.object(budget, "today", return_value=date(2026,12,26)),
            patch("requests.post"),
        ):
            obj = mocked.start()
            self.addCleanup(mocked.stop)
        self.send = obj
        self.send.return_value = Mock(status_code=200)
        self.send.return_value.json.return_value = {"credits": 1, "organic": []}

    def query(self):
        return budget.post("search", json={"num": 50, "q": "not persisted"}, timeout=5)

    def test_actual_debit_and_export(self):
        def network(*args, **kwargs):
            self.assertFalse(connection.in_atomic_block)
            self.assertEqual(SerperPeriod.objects.get().held, 5)
            self.assertFalse(kwargs["allow_redirects"])
            self.assertIn("X-API-KEY", kwargs["headers"])
            self.assertNotIn("test-only", args[0])
            return self.send.return_value

        self.send.side_effect = network
        self.assertIs(self.query(), self.send.return_value)
        p = SerperPeriod.objects.get()
        self.assertEqual((p.spent,p.held), (1,0))
        out = io.StringIO()
        call_command("serper_usage", stdout=out)
        self.assertTrue(out.getvalue().startswith("GRIDAR_SERPER_V1 "))
        rows = json.loads(out.getvalue().split(" ", 1)[1])
        self.assertEqual(rows,[{"period":"2026-12-24","spent":1,"held":0,"limit":2960,"stopped":False}])
        with self.assertRaises(budget.BudgetError):
            budget.finish(SerperDebit.objects.get().pk, 1)

    def test_no_reset_on_quota_change(self):
        SerperPeriod.objects.create(start=budget.FIRST, spent=2959)
        with self.assertRaises(budget.BudgetError):
            self.query()
        budget.post("search",json={"q":"test"},timeout=5)
        with self.assertRaises(budget.BudgetError):
            budget.post("search",json={"q":"test"},timeout=5)
        self.send.assert_called_once()
        self.assertEqual(SerperPeriod.objects.get().spent,2960)

    def test_held_and_cap(self):
        p = SerperPeriod.objects.create(start=budget.FIRST, spent=2950,held=6)
        with self.assertRaises(budget.BudgetError):
            self.query()
        self.send.assert_not_called()
        self.assertEqual(SerperDebit.objects.count(),0)
        p.refresh_from_db()
        self.assertEqual(p.held,6)

    def test_insufficient_balance_or_missing_account(self):
        for value in (692, None, -1, True):
            self.balance.return_value.json.return_value = {"balance":value}
            with self.assertRaises(budget.BudgetError):
                self.query()
        self.send.assert_not_called()

    def test_unknown_never_becomes_free(self):
        self.send.side_effect = TimeoutError("secret")
        with self.assertRaisesRegex(budget.BudgetError,"vérifier"):
            self.query()
        self.send.side_effect = None
        self.send.return_value.json.return_value = {"credits": True}
        with self.assertRaises(budget.BudgetError):
            self.query()
        self.assertEqual(SerperPeriod.objects.get().held,10)
        self.assertEqual(SerperDebit.objects.filter(state="unknown").count(),2)

    def test_overrun_stops_gridar(self):
        self.send.return_value.json.return_value = {"credits": 6}
        for _ in range(2):
            with self.assertRaises(budget.BudgetError):
                self.query()
        self.send.assert_called_once()
        self.assertEqual(SerperPeriod.objects.get().spent,6)

    def test_no_charge_inside_outer_transaction(self):
        with transaction.atomic(), self.assertRaises(budget.BudgetError):
            self.query()
        self.send.assert_not_called()

    @skipUnless(connection.vendor == "postgresql","Requires real PostgreSQL row locks")
    def test_concurrent_last_credit(self):
        SerperPeriod.objects.create(start=budget.FIRST,spent=2959)
        start=Barrier(6)
        def work(_):
            try:
                start.wait(timeout=10)
                budget.post("search",json={"q":"test"},timeout=5)
                return 1
            except budget.BudgetError:
                return 0
            finally:
                connections.close_all()
        with ThreadPoolExecutor(max_workers=6) as pool:
            self.assertEqual(sum(pool.map(work,range(6))),1)
        self.send.assert_called_once()
        self.assertEqual(SerperPeriod.objects.get().spent,2960)
