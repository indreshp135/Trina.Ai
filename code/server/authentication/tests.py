from django.test import TestCase, Client
from django.contrib.auth.models import User
from rest_framework import status


class LoginViewTest(TestCase):
    def setUp(self):
        self.client = Client()
        self.base_url = '/auth/'
        self.test_user = User.objects.create_user(username='testuser', password='testpassword')
        self.test_user.save()

    def test_successful_login(self):
        response = self.client.post(
            self.base_url + 'login/', {'username': 'testuser', 'password': 'testpassword'})
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertTrue('token' in response.data)

        # Check if token is valid
        token = response.data['token']
        response = self.client.get(self.base_url + 'user/', HTTP_AUTHORIZATION='Token ' + token)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['username'], 'testuser')

    def test_unsuccessful_login_invalid_username(self):
        response = self.client.post(
            self.base_url+'login/', {'username': 'wronguser', 'password': 'testpassword'})
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_unsuccessful_login_invalid_password(self):
        response = self.client.post(
            self.base_url+'login/', {'username': 'testuser', 'password': 'wrongpassword'})
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_unsuccessful_login_invalid_data(self):
        response = self.client.post(self.base_url+'login/', {'username': 'testuser'})
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_successful_logout(self):
        # Log in the user
        response = self.client.post(self.base_url+'login/',
                                    {'username': 'testuser', 'password': 'testpassword'})
        token = response.data['token']

        # Log out the user
        response = self.client.post(self.base_url+'logout/', HTTP_AUTHORIZATION='Token ' + token)
        self.assertEqual(response.status_code, status.HTTP_200_OK)

        # Try to use the same token to access a protected route
        response = self.client.get(self.base_url+'user/')
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)