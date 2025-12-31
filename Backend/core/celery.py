from __future__ import absolute_import, unicode_literals
import os
from celery import Celery
from django.conf import settings
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
app = Celery('inventory')
app.config_from_object('django.conf:settings', namespace='CELERY')
app.autodiscover_tasks()
from celery.schedules import crontab
app.conf.beat_schedule = {
    'send-daily-report': {
        'task': 'inventory.tasks.send_daily_inventory_report',
        'schedule': crontab(hour=9, minute=0),  # 9 AM daily
    },
    'check-low-stock': {
        'task': 'inventory.tasks.send_low_stock_alert',
        'schedule': crontab(hour=9, minute=30),  # 9:30 AM daily
    },
}