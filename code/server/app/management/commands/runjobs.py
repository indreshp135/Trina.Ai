from django.core.management.base import BaseCommand
from app.cron import everyday
import logging

logger = logging.getLogger(__name__)


class Command(BaseCommand):
    help = 'Runs cron jobs'
    def handle(self, *args, **options):
        logger.info('Running cron job')
        everyday()
