from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import DashboardStatsAPIView, AlertViewSet

app_name = 'dashboard'

router = DefaultRouter()
router.register(r'alerts', AlertViewSet, basename='alert')

urlpatterns = [
    path('', DashboardStatsAPIView.as_view(), name='dashboard-root'),
    path('stats/', DashboardStatsAPIView.as_view(), name='dashboard-stats'),
    path('', include(router.urls)),
]
