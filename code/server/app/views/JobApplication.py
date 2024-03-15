from rest_framework import generics
from app.models import JobApplication
from app.serializers.JobApplicationSerializer import JobApplicationListSerializer


class JobApplicationList(generics.ListAPIView):
    serializer_class = JobApplicationListSerializer

    def get_queryset(self):
        # include candidate details
        job_id = self.kwargs['job_id']
        return JobApplication.objects.filter(job_id=job_id).select_related('candidate')


class JobApplicationIndividual(generics.RetrieveAPIView):
    serializer_class = JobApplicationListSerializer
    queryset = JobApplication.objects.all()
    lookup_field = 'ja_id'
    lookup_url_kwarg = 'ja_id'
