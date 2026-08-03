from django.core.management.base import BaseCommand, CommandError

from portf.export import export_site


class Command(BaseCommand):
    help = "Export the homepage and its static/media assets as a static site into dist/."

    def handle(self, *args, **options):
        try:
            dist = export_site()
        except RuntimeError as exc:
            raise CommandError(str(exc))
        self.stdout.write(self.style.SUCCESS(f"Static site exported to {dist}"))
