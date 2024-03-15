from rest_framework import generics, views
from rest_framework.decorators import api_view, parser_classes, action
from drf_yasg.utils import swagger_auto_schema
from drf_yasg import openapi
from django.http import HttpResponse, JsonResponse
from rest_framework.parsers import FileUploadParser, MultiPartParser, FormParser
from rest_framework.viewsets import ViewSet
from rest_framework.response import Response
from app.serializers.FileSerializer import UploadSerializer
from rest_framework import generics
from app.utils.drive import pdf_list_from_drive
from app.utils.ocr import ResumeOcr
from app.models import JobApplication, Job, InitialScreening
import os
class GetVideoList(views.APIView):
    @swagger_auto_schema( operation_description='Get video list for job application')
    def get(self, request, job_application_id):
        try:
            job_application = JobApplication.objects.get(ja_id=job_application_id)
            screening_questions = job_application.questions.all()
            list_of_videos = [x.is_id for x in screening_questions]
            return JsonResponse({'status': 200, 'list_of_videos': list_of_videos})
        except ValueError:
            return JsonResponse({'status': 500, 'error': ValueError})

class GetVideo(views.APIView):
    @swagger_auto_schema(operation_description='Get a particular video')
    def get(self, request, qn_video_id):
        try:
            question = InitialScreening.objects.get(is_id=qn_video_id, question_video__isnull=False)

            video_path = f'app/video_files/{qn_video_id}.mp4'

            if os.path.isfile(video_path):
                with open(video_path, 'rb') as f:
                    video_data = f.read()
            else:
                return JsonResponse({'status': 500, 'error': 'File does not exist'})

            return HttpResponse(video_data, content_type="video/mp4")
        
        except ValueError:
            JsonResponse({'status': 500, 'error': ValueError})
        

class UploadResume(generics.CreateAPIView):
    serializer_class = UploadSerializer
    parser_classes= (MultiPartParser, FormParser)
    def list(self, request):
        return Response("GET API")
    
    @swagger_auto_schema(
        manual_parameters=[
            openapi.Parameter('file_uploaded', in_=openapi.IN_FORM, type=openapi.TYPE_FILE),
            openapi.Parameter('candidate_name', in_=openapi.IN_FORM, type=openapi.TYPE_STRING),
            openapi.Parameter('job_id', in_=openapi.IN_FORM, type=openapi.TYPE_INTEGER)
            
        ],
        responses={200: "Success"},
    )
    def post(self, request):
        file_uploaded = request.FILES.get('file_uploaded')
        candidate_name = request.data['candidate_name']
        job_id = request.data['job_id']

        serializer = UploadSerializer(data=request.data)

        if serializer.is_valid():
            ocrInstance = ResumeOcr()

            extracted_text = ocrInstance.text_from_pdf(file_uploaded.read())
            content_type = file_uploaded.content_type

            print(extracted_text)
            job = Job.objects.get(job_id = job_id)
            JobApplication.objects.create(
                job_id = job,
                resume_contents = extracted_text,
                candidate_name = candidate_name
            )
            response = "POST API and you have uploaded a {} file".format(content_type)
            return Response(response)

@swagger_auto_schema(
    method="POST",
    operation_id="upload_drive",
    request_body=
        openapi.Schema(
            type=openapi.TYPE_OBJECT,
            required=["drive"],
            properties={
                'drive': openapi.Schema(type=openapi.TYPE_STRING)
            }
        ),

    responses={
        200: "upload successful",
        404: "drive invalid",
    },
)
@api_view(["POST"])
def UploadDrive(request):
    file_list = pdf_list_from_drive(request.data['drive'])
    if hasattr(file_list[0], 'error'):
        return(JsonResponse({'status': 500, 'error': file_list}))
    return JsonResponse({'status': 200, 'data': file_list})






