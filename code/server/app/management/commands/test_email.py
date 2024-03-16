from django.core.management.base import BaseCommand
from app.cron import everyday
import logging
from scripts.email import send_email

logger = logging.getLogger(__name__)


class Command(BaseCommand):
    help = 'Runs cron jobs'
    

    def handle(self, *args, **options):
        template_path = "./scripts/email_Template.html"
        context = {
            'name': 'John Doe',
            'link': 'https://www.example.com'
        }
        from_email = "sgokulraj1525@gmail.com"
        to_email = "shrihari101307@gmail.com"
        subject = "Invitation to next round of interview"
        
        send_email(from_email, to_email, subject, context)