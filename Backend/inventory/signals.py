from django.db.models.signals import post_save
from django.dispatch import receiver
from django.core.mail import send_mail
from django.conf import settings

from .models import Inventory
from accounts.models import User
from dashboard.models import Alert

@receiver(post_save, sender=Inventory)
def low_stock_alert(sender, instance, **kwargs):
    """
    Send email alert and create database notification when inventory item falls below reorder level.
    """
    try:
        # Check low stock
        if instance.quantity <= instance.reorder_level:
            # Create Database Alert
            alert_msg = f"{instance.name} stock is low ({instance.quantity} left)"
            # Avoid duplicate unread alerts for same item
            if not Alert.objects.filter(message__startswith=f"{instance.name} stock is low", read=False).exists():
                Alert.objects.create(
                    type='low',
                    message=alert_msg
                )

            # Send Email
            admins = User.objects.filter(role='admin').values_list('email', flat=True)
            if admins:
                send_mail(
                    subject='⚠️ Low Stock Alert',
                    message=f'''
Item: {instance.name}
SKU: {instance.sku}
Quantity left: {instance.quantity}
Reorder Level: {instance.reorder_level}
                    ''',
                    from_email=settings.DEFAULT_FROM_EMAIL,
                    recipient_list=list(admins),
                    fail_silently=True
                )
    except Exception as e:
        import logging
        logger = logging.getLogger(__name__)
        logger.error(f"Failed to process low stock alert for {instance.sku}: {e}")
