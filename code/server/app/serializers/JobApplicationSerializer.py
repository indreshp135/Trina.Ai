from rest_framework import serializers
from app.models import JobApplication
from django.contrib.auth.models import User


class CandidateSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'first_name', 'email']


class JobApplicationListSerializer(serializers.ModelSerializer):
    candidate = CandidateSerializer(read_only=True)

    class Meta:
        model = JobApplication
        fields = '__all__'
        depth = 1


class JobApplicationSerializer(serializers.ModelSerializer):
    candidate = CandidateSerializer(read_only=True)
    
    class Meta:
        model = JobApplication
        fields = '__all__'
        depth = 1