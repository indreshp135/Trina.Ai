from rest_framework import generics
from app.models import Job
from app.serializers.JobSerializer import JobSerializer, JobListSerializer

class JobList(generics.ListAPIView):
    serializer_class=JobListSerializer
    queryset = Job.objects.all()

class JobCreate(generics.CreateAPIView):
    queryset = Job.objects.all()
    serializer_class = JobSerializer

class JobDelete(generics.DestroyAPIView):
    serializer_class=JobListSerializer
    queryset = Job.objects.all()

class JobUpdate(generics.UpdateAPIView):
    serializer_class=JobListSerializer
    queryset = Job.objects.all()