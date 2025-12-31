from django.urls import reverse
from rest_framework.test import APITestCase, APIClient
from rest_framework import status
from django.contrib.auth import get_user_model

User = get_user_model()

class InventoryAPITest(APITestCase):
    def setUp(self):
        # Create a user and obtain JWT token
        self.user = User.objects.create_superuser(email='testuser@example.com', password='testpass')
        self.client = APIClient()
        # Obtain token via login endpoint
        token_url = reverse('accounts:login')
        response = self.client.post(token_url, {'email': 'testuser@example.com', 'password': 'testpass'}, format='json')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.token = response.data['access']
        self.client.credentials(HTTP_AUTHORIZATION='Bearer ' + self.token)

    def test_create_inventory_item_success(self):
        url = reverse('inventory:inventory-list')
        payload = {
            "name": "Test Item",
            "sku": "TEST001",
            "quantity": 10,
            "unit_price": "5.00",
            "reorder_level": 2,
            "category": "Test",
            "supplier": "Test Supplier",
            "expiry_date": "2025-12-31",
        }
        response = self.client.post(url, payload, format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertIn('id', response.data)
        self.assertEqual(response.data['sku'], payload['sku'])

    def test_create_inventory_item_missing_required(self):
        url = reverse('inventory:inventory-list')
        payload = {"name": "", "sku": ""}
        response = self.client.post(url, payload, format='json')
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
