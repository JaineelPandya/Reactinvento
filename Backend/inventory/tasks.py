from celery import shared_task
from django.core.mail import send_mail
from django.template.loader import render_to_string
from django.conf import settings
from .models import Inventory
@shared_task
def send_low_stock_alert():
    low_stock_items = Inventory.objects.filter(quantity__lte=models.F('reorder_level'))
    if low_stock_items.exists():
        subject = 'Low Stock Alert'
        message = render_to_string('emails/low_stock_alert.html', {
            'items': low_stock_items
        })
        send_mail(
            subject,
            message,
            settings.DEFAULT_FROM_EMAIL,
            [settings.ADMIN_EMAIL],
            fail_silently=False,
            html_message=message
        )
@shared_task
def send_daily_inventory_report():
    from datetime import date
    today = date.today()
    items = Inventory.objects.all()
    total_value = sum(item.quantity * item.unit_price for item in items)
    
    subject = f'Daily Inventory Report - {today}'
    message = render_to_string('emails/daily_report.html', {
        'date': today,
        'items': items,
        'total_value': total_value
    })
    
    send_mail(
        subject,
        message,
        settings.DEFAULT_FROM_EMAIL,
        [settings.ADMIN_EMAIL],
        fail_silently=False,
        html_message=message
    )