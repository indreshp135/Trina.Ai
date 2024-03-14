"""
URL configuration for server project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.0/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path
from app.views.health import ping
from app.views.Job import JobCreate, JobList, JobDelete, JobUpdate
from app.views.JobDescription import JDCreate, JDByJob, JDDelete, JDUpdate
from app.views.Candidate import UploadDrive, UploadResume
from django.conf.urls.static import static
from rest_framework_swagger.views import get_swagger_view
from drf_yasg.views import get_schema_view
from drf_yasg import openapi
from rest_framework import permissions
from django.conf import settings

schema_view = get_schema_view(
    openapi.Info(
        title="VTK-DB",
        default_version='v1',),
    public=True,
    permission_classes=(permissions.AllowAny,),
)
urlpatterns = [
    path('docs/', schema_view.with_ui('swagger', cache_timeout=0),name='schema-swagger-ui'),
    path('admin/', admin.site.urls),
    path('ping/', ping, name='ping'),

    ## Job related
    path('job/all', JobList.as_view(), name='All jobs'),
    path('job', JobCreate.as_view(), name='Create Job'),
    path('job/<int:pk>/delete', JobDelete.as_view(), name='Delete Job'),
    path('job/<int:pk>/update', JobUpdate.as_view(), name='Update Job'),

    ##JD related
    path('jd', JDCreate.as_view(), name='create job description'),
    path('jd/<int:job_id>/job', JDByJob.as_view(), name='get job description by job id'),
    path('jd/<int:pk>/delete', JDDelete.as_view(), name='delete job description'),
    path('jd/<int:pk>/update', JDUpdate.as_view(), name='Update Job description'),

    ##Candidate related
    path('resume/drive', UploadDrive, name='upload drive link'),
    path('resume/upload', UploadResume.as_view(), name='upload resume')

]
