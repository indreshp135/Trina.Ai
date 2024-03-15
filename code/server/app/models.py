from django.utils.translation import gettext_lazy as _
from django.db import models
from app.utils.enums import LobChoices, Location
from django.contrib.postgres.fields import ArrayField
from django.contrib.auth.models import User


class Job(models.Model):
    job_id = models.AutoField(primary_key=True)
    job_code = models.CharField(max_length=255, unique=True)
    created_at = models.DateTimeField(auto_now_add=True)
    title = models.CharField(max_length=255, default='Program Analyst')
    location = ArrayField(models.CharField(max_length=255, choices=Location.choices, default='BLR'))
    lob = models.CharField(max_length=255, choices=LobChoices.choices)
    description = models.TextField(default='This is a job description')
    closing_date = models.DateField(null=True, blank=True)
    
    def __str__(self):
        return str(self.title)+' ('+str(self.job_code)+')' + ' - ' + str(self.job_id)

class JobDescription(models.Model):
    jd_id = models.AutoField(primary_key=True)
    job_id = models.ForeignKey(Job, related_name='job_descriptions', on_delete=models.CASCADE)
    category = models.CharField(max_length=255)
    description = models.TextField()

    def __str__(self):
        return str(self.job_id) + '-' + str(self.category) + '-' + str(self.jd_id)

class JobApplication(models.Model):
    ja_id = models.AutoField(primary_key=True)
    job_id = models.ForeignKey(Job, related_name='job_applications', on_delete=models.CASCADE, default=1)
    candidate = models.ForeignKey(User, related_name='job_applications', on_delete=models.CASCADE, default=1)
    resume_contents = models.TextField()
    resume_pdf = models.FileField(upload_to='resumes/', null=True, blank=True)
    resume_analysis = models.JSONField(null=True, blank=True)
    answer_analysis = models.JSONField(null=True, blank=True)
    def __str__(self):
        return f"{self.candidate.username} - {self.job_id}"

class InitialScreening(models.Model):
    is_id = models.AutoField(primary_key=True)
    job_application = models.ForeignKey(JobApplication, related_name='initial_screenings', on_delete=models.CASCADE, default=1)
    answer_video = models.FileField(upload_to='answers/', null=True, blank=True)
    answer_text = models.TextField(null=True, blank=True)
    question_video = models.FileField(upload_to='questions/', null=True, blank=True)
    question_text = models.TextField(null=True, blank=True)
    vtt_file = models.FileField(upload_to='vtt/', null=True, blank=True)

    def __str__(self):
        return str(self.is_id) + ' - ' + str(self.job_application) + ' - ' + str(self.question_text)