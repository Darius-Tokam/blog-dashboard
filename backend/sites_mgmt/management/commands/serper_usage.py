"""Read-only aggregate for the local controller, accessed through Railway SSH."""
import json

from django.core.management.base import BaseCommand

from sites_mgmt.models import SerperPeriod
from sites_mgmt.serper_budget import envelope


class Command(BaseCommand):
    help = "Exporter les cumuls Serper de Gridar sans données de recherche"

    def handle(self, *args, **options):
        rows = [
            {"period": r.start.isoformat(), "spent": r.spent, "held": r.held,
             "limit": envelope(r.start)[1], "stopped": r.stopped}
            for r in SerperPeriod.objects.order_by("start")
        ]
        self.stdout.write("GRIDAR_SERPER_V1 " + json.dumps(rows))
