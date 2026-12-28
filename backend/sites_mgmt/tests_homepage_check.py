from unittest.mock import Mock, patch

from django.core.cache import cache
from django.test import SimpleTestCase, override_settings
from rest_framework.test import APIClient

from . import views


@override_settings(CACHES={"default": {"BACKEND": "django.core.cache.backends.locmem.LocMemCache",
                                     "LOCATION": "checker-test"}})
class HomepageCheckTests(SimpleTestCase):
    path = "/api/public/homepage-check/"

    def setUp(self):
        cache.clear()
        self.client = APIClient()
        for owner, name in [(views, "_mots_cles_par_llm"), (views.serper_budget, "post"),
                            (views.PublicAuditView, "post")]:
            guard = patch.object(owner, name)
            mock = guard.start()
            self.addCleanup(guard.stop)
            self.addCleanup(mock.assert_not_called)

    def check_home(self, domain):
        return self.client.post(self.path, {"domain": domain}, format="json")

    @patch.object(views, "safe_get")
    def test_public_contract_and_free_cached_repeat(self, fetch):
        html = '<title>Test</title><h1>Welcome</h1><h2>Our work</h2><p>Private copy</p>'
        fetch.return_value = Mock(ok=True, text=html, content=html.encode(), url="https://gridar.app/",
                                  headers={"Content-Type": "text/html"}, encoding="utf-8")
        response = self.check_home("WWW.GRIDAR.APP")
        self.assertEqual(response.status_code, 200)
        payload = response.json()
        self.assertEqual(set(payload), {"domain", "onpage", "crawl", "checked_at"})
        self.assertEqual(payload["domain"], "gridar.app")
        self.assertEqual(payload["crawl"], {"title": "Test", "h1": "Welcome", "meta_description": ""})
        self.assertNotIn("Private copy", str(payload))
        self.assertEqual(payload["onpage"]["score"], 50)
        self.assertEqual(len(payload["onpage"]["controles"]), 8)
        self.assertEqual(self.check_home("gridar.app").json(), payload)
        self.assertEqual(fetch.call_count, 1)
        self.assertEqual(fetch.call_args.args[0], "https://gridar.app")
        self.assertIsNone(cache.get("public-audit:v2:gridar.app"))

    @patch.object(views, "_crawl_homepage")
    def test_only_a_hostname_reaches_the_existing_crawler(self, crawl):
        for domain in [None, [], "", "no spaces", "domain.ca/path", "site.ca?x=1"]:
            self.assertEqual(self.check_home(domain).status_code, 400)
        crawl.assert_not_called()

    @patch.object(views, "_crawl_homepage")
    def test_failure_is_never_a_zero_score_or_cached(self, crawl):
        crawl.return_value = {"error": "Private diagnostics"}
        result = self.check_home("gridar.app")
        self.assertEqual(result.status_code, 422)
        self.assertEqual(result.json(), {"error": "unavailable"})
        crawl.return_value = {"title": "", "_html": "<body>No headings</body>"}
        self.assertEqual(self.check_home("gridar.app").json()["onpage"]["score"], 0)

    def test_throttle_applies_even_to_invalid_requests(self):
        for _ in range(6):
            self.assertEqual(self.check_home("").status_code, 400)
        self.assertEqual(self.check_home("").status_code, 429)
