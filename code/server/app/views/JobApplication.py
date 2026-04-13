from rest_framework import generics
from rest_framework.authentication import TokenAuthentication
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from app.models import JobApplication
from app.serializers.JobApplicationSerializer import JobApplicationListSerializer


class JobApplicationList(generics.ListAPIView):
    serializer_class = JobApplicationListSerializer
    authentication_classes = [TokenAuthentication]
    permission_classes = [IsAdminUser]

    def get_queryset(self):
        # include candidate details; admin-only endpoint
        job_id = self.kwargs['job_id']
        return JobApplication.objects.filter(job_id=job_id).select_related('candidate')


class JobApplicationIndividual(generics.RetrieveAPIView):
    serializer_class = JobApplicationListSerializer
    authentication_classes = [TokenAuthentication]
    permission_classes = [IsAuthenticated]
    lookup_field = 'ja_id'
    lookup_url_kwarg = 'ja_id'

    def get_queryset(self):
        # Restrict to the requesting user's own applications (IDOR prevention).
        # Admins can view any application.
        if self.request.user.is_staff or self.request.user.is_superuser:
            return JobApplication.objects.all()
        return JobApplication.objects.filter(candidate=self.request.user)
