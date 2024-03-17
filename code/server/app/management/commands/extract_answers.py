from django.core.management.base import BaseCommand
from app.cron import everyday
import logging
from app.models import InitialScreening
from app.utils.extract_answers import extract_answers
from django.db.models import Q

logger = logging.getLogger(__name__)


class Command(BaseCommand):
    help = 'Runs cron jobs'

    def handle(self, *args, **options):
        screening = InitialScreening.objects.filter(
            answer_text__isnull=True).exclude(Q(answer_video__isnull=True) | Q(answer_video__exact=''))
        for s in screening:
            print(f'Processing {s}')
            extract_answers.delay(s.is_id)
