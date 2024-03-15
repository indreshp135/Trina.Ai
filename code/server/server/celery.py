import os

from celery import Celery


os.environ.setdefault("DJANGO_SETTINGS_MODULE", "server.settings")
app = Celery("server")
app.config_from_object("django.conf:settings", namespace="CELERY")
app.control.purge()
app.autodiscover_tasks()
