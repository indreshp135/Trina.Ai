
from rest_framework.authentication import TokenAuthentication, BasicAuthentication
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from drf_yasg.utils import swagger_auto_schema

from django.contrib.auth.models import User
from rest_framework.authtoken.models import Token

from .serializers import LoginSerializer, RegisterSerializer
from rest_framework.views import APIView

class RegisterView(APIView):
    serializer_class = RegisterSerializer
    queryset = User.objects.all()
    permission_classes = []
    authentication_classes = []
    
    @swagger_auto_schema(request_body=RegisterSerializer, operation_description='Register a new user')
    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            if serializer.validated_data['role'] == 'admin':
                user = User.objects.create_superuser(username=serializer.validated_data['email'],
                                                email=serializer.validated_data['email'],
                                                password=serializer.validated_data['password'])
                user.first_name = serializer.validated_data['name']
                user.save()
                return Response({'message': "Admin created successfully"}, status=status.HTTP_201_CREATED)
            else:
                user = User.objects.create_user(username=serializer.validated_data['email'],
                                                email=serializer.validated_data['email'],
                                                password=serializer.validated_data['password'])
                user.first_name = serializer.validated_data['name']
                user.save()
                return Response({'message': "User created successfully"}, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    

class LoginView(APIView):
    serializer_class = LoginSerializer
    permission_classes = []
    authentication_classes = []

    @swagger_auto_schema(request_body=LoginSerializer, operation_description='Login')
    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        if serializer.is_valid():
            # Get user object
            user = User.objects.filter(email=serializer.validated_data['email']).first()

            # Check if user exists
            if not user:
                return Response({'message': "Invalid name or password"},
                                status=status.HTTP_401_UNAUTHORIZED)

            if not user.check_password(serializer.validated_data['password']):
                return Response({'message': "Invalid name or password"},
                                status=status.HTTP_401_UNAUTHORIZED)

            token, _ = Token.objects.get_or_create(user=user)
            return Response({'token': token.key}, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class LogoutView(APIView):
    authentication_classes = [TokenAuthentication]
    permission_classes = [IsAuthenticated]

    def post(self, request):
        try:
            request.user.auth_token.delete()
            return Response(status=status.HTTP_200_OK)
        except Exception as e:
            return Response(status=status.HTTP_400_BAD_REQUEST)


class UserView(APIView):
    authentication_classes = [TokenAuthentication, BasicAuthentication]
    permission_classes = [IsAuthenticated]

    @swagger_auto_schema(operation_description='Get user details')
    def get(self, request):
        return Response({'name': request.user.first_name, 'role': 'admin' if request.user.is_superuser else 'client',  # noqa
                         'email': request.user.email}, status=status.HTTP_200_OK)