from rest_framework import generics
from app.models import JobDescription
from app.serializers.JDSerializer import JDSerializer, JDListSerializer
from django.http import HttpResponse

class JDCreate(generics.CreateAPIView):
    queryset = JobDescription.objects.all()
    serializer_class = JDSerializer
    def get_serializer(self, *args, **kwargs):
        if(isinstance(kwargs.get("data", {}), list)):
            kwargs["many"]  = True
        
        return super(JDCreate, self).get_serializer(*args, **kwargs)

class JDByJob(generics.ListAPIView):
    serializer_class = JDListSerializer
    def get_queryset(self):
        return JobDescription.objects.filter(job_id=self.kwargs['job_id'])

class JDDelete(generics.DestroyAPIView):
    queryset = JobDescription.objects.all()
    serializer_class = JDSerializer

class JDUpdate(generics.UpdateAPIView):
    queryset = JobDescription.objects.all()
    serializer_class = JDSerializer
