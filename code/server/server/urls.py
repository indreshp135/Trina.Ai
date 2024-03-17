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
from django.urls import path, include, re_path
from app.views.health import ping
from app.views.Job import JobCreate, JobDelete, JobUpdate, JobSearch, JobListOpen, JobListClosed, JobListInterviewed
from app.views.JobApplication import JobApplicationList, JobApplicationIndividual
from app.views.Candidate import UploadDrive, UploadResume, GetVideoList, UploadAnswer, GetAnswerVideosList, GetJAFromCandidate
from app.views.Ping import PingFunc
from drf_yasg.views import get_schema_view
from drf_yasg import openapi
from rest_framework import permissions

schema_view = get_schema_view(
    openapi.Info(
        title="VTK-DB",
        default_version='v1',),
    public=True,
    permission_classes=(permissions.AllowAny,),
)
urlpatterns = [
    re_path(r'^api/', include([
        path('docs/', schema_view.with_ui('swagger', cache_timeout=0),name='schema-swagger-ui'),
    path('admin/', admin.site.urls),
    # path('ping/', ping, name='ping'),
    
    # Auth related
    
    path('auth/', include('authentication.urls')),

    ## Job related
    path('job/open/', JobListOpen.as_view(), name='All jobs'),
    path('job/closed/', JobListClosed.as_view(), name='All closed jobs'),
    path('job/interviewed/', JobListInterviewed.as_view(), name='All interviewed jobs'),
    path('job/', JobCreate.as_view(), name='Create Job'),
    path('job/<int:pk>/delete/', JobDelete.as_view(), name='Delete Job'),
    path('job/<int:pk>/update/', JobUpdate.as_view(), name='Update Job'),
    path('job/<int:job_id>/', JobSearch.as_view(), name='Get Job by job id'),
    
    ## Job Application related
    path('ja/candidate/', GetJAFromCandidate.as_view(), name='Get job application by candidate'),
    path('job/ja/<int:job_id>/', JobApplicationList.as_view(), name='Get all job applications'),
    path('ja/<int:ja_id>/', JobApplicationIndividual.as_view(), name='Get job application by id'),

    ##Candidate related
    path('resume/drive/', UploadDrive, name='upload drive link'),
    path('resume/upload/', UploadResume.as_view(), name='upload resume'),
    path('video/list/<int:job_application_id>/', GetVideoList.as_view(), name='Get list of question videos'),
    path('answer/video/<int:job_application_id>/', GetAnswerVideosList.as_view(), name='Get list of answer videos'),
    path('answer/', UploadAnswer.as_view(), name='upload answers'),

    ##Ping related

    path('ping/', PingFunc, name='Upload ping'),
    path('ping', PingFunc, name='Upload ping'),
    
    path('search/', PingFunc, name='Search'),
    path('search', PingFunc, name='Search'),
    ])),
]

# Media files
from django.conf import settings
from django.conf.urls.static import static

urlpatterns += static('/api/media/', document_root=settings.MEDIA_ROOT)