from django.db import models

class Alert(models.Model):
    TYPE_CHOICES = [
        ('low', 'Low Stock'),
        ('expired', 'Expired'),
    ]
    
    type = models.CharField(max_length=20, choices=TYPE_CHOICES)
    message = models.CharField(max_length=255)
    read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.message
