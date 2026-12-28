from unittest.mock import Mock, patch

from django.core.cache import cache
from django.test import SimpleTestCase, override_settings
from rest_framework.test import APIClient

from . import views


@override_settings(CACHES={"default": {"BACKEND": "django.core.cache.backends.locmem.LocMemCache",
                                      "LOCATION": "position-check-tests"}})
class PublicRankTests(SimpleTestCase):
    def setUp(self):
        cache.clear()
        self.client = APIClient()
        env = patch.dict(views.os.environ, {"SERPER_API_KEY": "stub"})
        env.start()
        self.addCleanup(env.stop)
        post = patch.object(views.serper_budget, "post")
        self.search = post.start()
        self.addCleanup(post.stop)
        self.rows = [
            {"position": 7, "link": "https://www.shop.ca/?item=1"},
            {"position": 1, "link": "https://other.ca/shop.ca", "title": "Bike shop"},
            {"position": 3, "link": "https://blog.shop.ca/"},
        ]
        self.search.return_value = Mock(status_code=200)
        self.search.return_value.json.return_value = {"organic": self.rows}

    def check(self, **changes):
        data = dict(url="shop.ca", keyword="bike repair", city="Canada", language="en")
        data.update(changes)
        return self.client.post("/api/public/position-check/", data, format="json")

    def test_national_sample_reused_across_hosts_without_assuming_missing_ranks(self):
        result = self.check(url="https://www.shop.ca/").json()
        self.assertEqual(result["position"], 7)
        self.assertEqual(result["matched_url"], self.rows[0]["link"])
        self.assertEqual(result["total_results"], 3)
        self.assertEqual([x["position"] for x in result["top3"]], [1, 3])
        other = self.check(url="other.ca").json()
        self.assertEqual(other["position"], 1)
        self.assertEqual(result["checked_at"], other["checked_at"])
        self.assertFalse(self.check(url="missing.ca").json()["found"])
        self.search.assert_called_once_with("search", json={"q": "bike repair", "gl": "ca", "hl": "en"},
                                            timeout=15)

    def test_language_city_and_query_are_independent(self):
        for changes in ({"city": "Toronto"}, {"city": "Montreal"}, {"city": "Montréal", "language": "fr"},
                        {"city": "Toronto", "keyword": "vélo"}):
            self.assertEqual(self.check(**changes).status_code, 200)
        args = [c.kwargs["json"] for c in self.search.call_args_list]
        self.assertEqual(len(args), 4)
        self.assertEqual(args[0]["location"], "Toronto, Ontario, Canada")
        self.assertEqual(args[1]["location"], "Montreal, Quebec, Canada")
        self.assertEqual([p["hl"] for p in args], ["en", "en", "fr", "en"])
        self.assertTrue(all(views.serper_budget.ceiling("search", p) == 1 for p in args))

    def test_original_french_form(self):
        data = {"url": "shop.ca", "keyword": "vélo", "city": "Québec"}
        self.assertEqual(self.client.post("/api/public/position-check/", data, format="json").status_code, 200)
        params = self.search.call_args.kwargs["json"]
        self.assertEqual(params["hl"], "fr")
        self.assertEqual(params["location"], "Quebec City, Quebec, Canada")

    def test_invalid_input_never_bills(self):
        for bad in ({"language": "es"}, {"city": "London"}, {"url": "http://"},
                    {"keyword": "a" * 201}, {"keyword": []}, {"url": "a..ca"}):
            self.assertEqual(self.check(**bad).status_code, 400)
        self.search.assert_not_called()

    def test_incomplete_data_or_budget_stop_never_means_unranked(self):
        for rows in ([], [{"link": "https://shop.ca"}], [self.rows[0]] * 2,
                     [{"link": "javascript:alert(1)", "position": 1}]):
            self.search.return_value.json.return_value = {"organic": rows}
            self.assertEqual(self.check().status_code, 503)
        self.search.side_effect = views.serper_budget.BudgetError()
        self.assertEqual(self.check().status_code, 503)
        self.assertEqual(self.search.call_count, 5)
