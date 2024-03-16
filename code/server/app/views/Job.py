from rest_framework import generics
from app.models import Job
from app.serializers.JobSerializer import JobSerializer, JobListSerializer
from rest_framework.authentication import TokenAuthentication
from datetime import date, timedelta

today = date.today() + timedelta(hours=5, minutes=30)

class JobListOpen(generics.ListAPIView):
    serializer_class=JobListSerializer
    queryset = Job.objects.filter(closing_date__gte=today)
    
class JobListClosed(generics.ListAPIView):
    serializer_class=JobListSerializer
    queryset = Job.objects.filter(closing_date__lt=today, closing_date__gte = today - timedelta(days=2))
    
class JobListInterviewed(generics.ListAPIView):
    serializer_class=JobListSerializer
    queryset = Job.objects.filter(closing_date__lt=today - timedelta(days=2))

class JobCreate(generics.CreateAPIView):
    queryset = Job.objects.all()
    serializer_class = JobSerializer
    authentication_classes = [TokenAuthentication]

class JobDelete(generics.DestroyAPIView):
    serializer_class=JobListSerializer
    queryset = Job.objects.all()

class JobUpdate(generics.UpdateAPIView):
    serializer_class=JobListSerializer
    queryset = Job.objects.all()
    
class Job(generics.RetrieveAPIView):
    serializer_class=JobListSerializer
    queryset = Job.objects.all()
    lookup_field = 'job_id'
    lookup_url_kwarg = 'job_id'