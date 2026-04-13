from rest_framework import generics
from app.models import Job
from app.serializers.JobSerializer import JobSerializer, JobListSerializer
from rest_framework.authentication import TokenAuthentication
from rest_framework.permissions import IsAdminUser
from datetime import date, timedelta

today = date.today() + timedelta(hours=5, minutes=30)

class JobListOpen(generics.ListAPIView):
    serializer_class=JobListSerializer
    queryset = Job.objects.filter(closing_date__gte=today).order_by('-created_at')
    
class JobListClosed(generics.ListAPIView):
    serializer_class=JobListSerializer
    queryset = Job.objects.filter(closing_date__lt=today, closing_date__gte = today - timedelta(days=2)).order_by('-created_at')
    
class JobListInterviewed(generics.ListAPIView):
    serializer_class=JobListSerializer
    queryset = Job.objects.filter(closing_date__lt=today - timedelta(days=2)).order_by('-created_at')

class JobCreate(generics.CreateAPIView):
    queryset = Job.objects.all()
    serializer_class = JobSerializer
    authentication_classes = [TokenAuthentication]

class JobDelete(generics.DestroyAPIView):
    serializer_class=JobListSerializer
    queryset = Job.objects.all()
    authentication_classes = [TokenAuthentication]
    permission_classes = [IsAdminUser]

class JobUpdate(generics.UpdateAPIView):
    serializer_class=JobListSerializer
    queryset = Job.objects.all()
    authentication_classes = [TokenAuthentication]
    permission_classes = [IsAdminUser]
    
class JobSearch(generics.RetrieveAPIView):
    serializer_class=JobListSerializer
    queryset = Job.objects.all()
    lookup_field = 'job_id'
    lookup_url_kwarg = 'job_id'