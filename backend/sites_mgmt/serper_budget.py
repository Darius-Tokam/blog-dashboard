"""Server-side Serper accounting. No search terms, URLs or credentials in the ledger."""
import calendar
import logging
import os
import threading
from datetime import date, timedelta
from zoneinfo import ZoneInfo

import requests
from django.db import connections, transaction
from django.utils import timezone

from .models import SerperPeriod, SerperDebit

logger = logging.getLogger(__name__)
TZ = ZoneInfo("America/Toronto")
FIRST = date(2026, 12, 24)
SECOND = date(2027, 1, 24)
STANDARD = date(2027, 2, 24)
PORTFOLIO_MONDAY = 130 + 43
TEMPORARY_GRIDAR_LIMIT = 2960


class BudgetError(requests.RequestException):
    """Safe to include in operational reports."""


def envelope(day):
    """Protect the five sites, even while their local scheduler is offline."""
    if FIRST <= day < SECOND:
        start, end, cap = FIRST, SECOND, 20000
    elif SECOND <= day < STANDARD:
        start, end, cap = SECOND, STANDARD, 20000
    else:
        if day < FIRST:
            raise BudgetError("Période Serper non configurée")
        start = max(STANDARD, day.replace(day=1))
        end = day.replace(day=calendar.monthrange(day.year, day.month)[1]) + timedelta(days=1)
        cap = 2500
    if start < STANDARD:
        return start, TEMPORARY_GRIDAR_LIMIT
    monday = start + timedelta(days=(-start.weekday()) % 7)
    mondays = max(0, ((end - monday).days + 6) // 7)
    protected = mondays * PORTFOLIO_MONDAY
    return start, cap * 9 // 10 - protected


def today():
    return timezone.now().astimezone(TZ).date()


def ceiling(endpoint, payload):
    if endpoint not in ("search", "images", "autocomplete", "maps") or type(payload) is not dict:
        raise BudgetError("Opération Serper non autorisée")
    depth = payload.get("num", 10)
    if type(depth) is not int or not 1 <= depth <= 100:
        raise BudgetError("Profondeur Serper non autorisée")
    # The actual debit always comes from the response. Allow for Maps and deep queries.
    return max(3 if endpoint == "maps" else 1, (depth + 9) // 10)


def reserve(endpoint, maximum, balance):
    day = today()
    start, limit = envelope(day)
    with transaction.atomic(durable=True):
        period, _ = SerperPeriod.objects.select_for_update().get_or_create(start=start)
        if period.stopped or period.spent + period.held + maximum > limit:
            raise BudgetError("Budget Serper de Gridar indisponible")
        if start < STANDARD:
            end = SECOND if start == FIRST else STANDARD
            monday = day + timedelta(days=(-day.weekday()) % 7)
            scheduled = PORTFOLIO_MONDAY * max(0, ((end - monday).days + 6) // 7)
        else:
            scheduled = 2250 - limit
        if balance < scheduled + period.held + maximum:
            raise BudgetError("Solde Serper réservé aux cinq sites")
        period.held += maximum
        period.save(update_fields=["held"])
        debit = SerperDebit.objects.create(period=period, endpoint=endpoint, maximum=maximum)
    return debit.pk, day


def finish(pk, actual):
    with transaction.atomic(durable=True):
        debit = SerperDebit.objects.select_for_update().get(pk=pk)
        if debit.state != "pending":
            raise BudgetError("Débit Serper déjà traité")
        period = SerperPeriod.objects.select_for_update().get(pk=debit.period_id)
        if actual is None:
            # A timeout is not proof of zero cost. Keep the original maximum.
            debit.state = "unknown"
        else:
            debit.actual = actual
            debit.state = "settled" if actual <= debit.maximum else "overrun"
            period.held -= debit.maximum
            period.spent += actual
            if actual > debit.maximum:
                period.stopped = True
            period.save(update_fields=["spent", "held", "stopped"])
        debit.save(update_fields=["actual", "state"])


def post(endpoint, *, json, timeout):
    conn = connections["default"]
    if conn.in_atomic_block:
        raise BudgetError("Appel Serper dans une transaction non autorisé")
    # Short-lived audit thread pools have no Django request_finished handler.
    own = conn.connection is None and threading.current_thread() is not threading.main_thread()
    try:
        return _send(endpoint, json, timeout)
    finally:
        if own:
            conn.close()


def _send(endpoint, json, timeout):
    key = os.environ.get("SERPER_API_KEY")
    if not key:
        raise BudgetError("Serper non configuré")
    maximum = ceiling(endpoint, json)
    try:
        account = requests.get("https://google.serper.dev/account", headers={"X-API-KEY": key},
                               timeout=5, allow_redirects=False)
        balance = account.json()["balance"]
        if account.status_code != 200 or type(balance) is not int or balance < 0:
            raise ValueError
    except Exception:
        raise BudgetError("Solde Serper indisponible") from None
    pk, day = reserve(endpoint, maximum, balance)
    if today() != day:
        finish(pk, 0)
        raise BudgetError("Changement de date Serper")
    try:
        response = requests.post(
            "https://google.serper.dev/" + endpoint, headers={"X-API-KEY": key},
            json=json, timeout=timeout, allow_redirects=False,
        )
        data = response.json()
        cost = data.get("credits") if isinstance(data, dict) else None
        if type(cost) is not int or cost < 0:
            raise ValueError("Coût absent")
    except Exception:
        finish(pk, None)
        logger.warning("Débit Serper à vérifier, opération %s", pk)
        raise BudgetError("Coût Serper à vérifier") from None
    finish(pk, cost)
    if cost > maximum:
        logger.error("Plafond Serper dépassé, opération %s", pk)
        raise BudgetError("Tarif Serper supérieur à la réservation")
    return response
