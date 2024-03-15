from django.contrib import admin
from .models import Job, JobDescription, JobApplication, InitialScreening

admin.site.register(Job)
# admin.site.register(JobDescription)
admin.site.register(JobApplication)
admin.site.register(InitialScreening)
# Register your models here.
