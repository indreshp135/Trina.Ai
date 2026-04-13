from rest_framework import generics, views
from rest_framework.decorators import api_view, parser_classes, action
from drf_yasg.utils import swagger_auto_schema
from drf_yasg import openapi
from django.http import JsonResponse
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.viewsets import ViewSet
from rest_framework.response import Response
from app.serializers.FileSerializer import UploadSerializer, UploadAnswerSerializer
from rest_framework import generics
from app.utils.drive import pdf_list_from_drive
from app.utils.ocr import ResumeOcr
from app.models import JobApplication, Job, InitialScreening
from rest_framework.authentication import TokenAuthentication, BasicAuthentication
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from app.utils.extract_answers import extract_answers
from app.serializers.JobApplicationSerializer import JobApplicationListSerializer


class GetVideoList(views.APIView):
    authentication_classes = [TokenAuthentication]
    permission_classes = [IsAuthenticated]

    @swagger_auto_schema(operation_description='Get video list for job application')
    def get(self, request, job_application_id):
        try:
            initial_screening = InitialScreening.objects.filter(
                job_application_id=job_application_id)
            print(initial_screening)
            list_of_videos = [{"id": x.is_id, "url": x.question_video.url,
                               "vtt": x.vtt_file.url} for x in initial_screening]
            return JsonResponse({'status': 200, 'list_of_videos': list_of_videos})
        except ValueError:
            return JsonResponse({'status': 500, 'error': 'Invalid job application ID'})


class GetAnswerVideosList(views.APIView):
    authentication_classes = [TokenAuthentication]
    permission_classes = [IsAdminUser]

    @swagger_auto_schema(operation_description='Get answer video list for job application')
    def get(self, request, job_application_id):
        try:
            initial_screening = InitialScreening.objects.filter(
                job_application_id=job_application_id)
            list_of_videos = [{"id": x.is_id, "url": x.answer_video.url,
                               "answer_text": x.answer_text, "question_text": x.question_text} for x in initial_screening]
            return JsonResponse({'status': 200, 'list_of_videos': list_of_videos})
        except ValueError:
            return JsonResponse({'status': 500, 'error': 'Invalid job application ID'})


class UploadResume(generics.CreateAPIView):
    serializer_class = UploadSerializer
    authentication_classes = [TokenAuthentication, BasicAuthentication]
    parser_classes = (MultiPartParser, FormParser)

    def list(self, request):
        return Response("GET API")

    @swagger_auto_schema(
        manual_parameters=[
            openapi.Parameter(
                'file_uploaded', in_=openapi.IN_FORM, type=openapi.TYPE_FILE),
            openapi.Parameter('job_id', in_=openapi.IN_FORM,
                              type=openapi.TYPE_INTEGER),

        ],
        responses={200: "Success"},
    )
    def post(self, request):
        if request.user.is_anonymous:
            return JsonResponse({'status': 401, 'error': 'Unauthenticated'})
        file_uploaded = request.FILES.get('file_uploaded')
        job_id = request.data['job_id']

        serializer = UploadSerializer(data=request.data)

        print(request.user)

        if serializer.is_valid():
            ocrInstance = ResumeOcr()

            extracted_text = ocrInstance.text_from_pdf(file_uploaded.read())
            content_type = file_uploaded.content_type

            job = Job.objects.get(job_id=job_id)
            JobApplication.objects.create(
                job_id=job,
                resume_contents=extracted_text,
                candidate=request.user,
                resume_pdf=file_uploaded,
                resume_analysis={},
            )
            response = "POST API and you have uploaded a {} file".format(
                content_type)
            return Response(response)

        else:
            return JsonResponse(status=500, data=serializer.errors)


@swagger_auto_schema(
    method="POST",
    operation_id="upload_drive",
    request_body=openapi.Schema(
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
    if not request.user or not request.user.is_authenticated:
        return JsonResponse({'status': 401, 'error': 'Authentication required'}, status=401)
    file_list = pdf_list_from_drive(request.data['drive'])
    if hasattr(file_list[0], 'error'):
        return (JsonResponse({'status': 500, 'error': file_list}))
    return JsonResponse({'status': 200, 'data': file_list})


class UploadAnswer(generics.CreateAPIView):
    parser_classes = (MultiPartParser, FormParser)
    serializer_class = UploadAnswerSerializer
    authentication_classes = [TokenAuthentication]
    permission_classes = [IsAuthenticated]

    @swagger_auto_schema(
        manual_parameters=[
            openapi.Parameter(
                'file_uploaded', in_=openapi.IN_FORM, type=openapi.TYPE_FILE),
            openapi.Parameter('question_id', in_=openapi.IN_FORM,
                              type=openapi.TYPE_INTEGER)
        ],
        responses={200: "Success"},
    )
    def post(self, request):
        file_uploaded = request.FILES.get('file_uploaded')
        question_id = request.data['question_id']

        serializer = UploadAnswerSerializer(data=request.data)

        if serializer.is_valid():
            question = InitialScreening.objects.get(is_id=question_id)
            question.answer_video = file_uploaded
            question.save()
            response = "POST API and you have uploaded a video file"
            extract_answers.delay(question_id)
            return Response(response)


class GetJAFromCandidate(generics.ListAPIView):
    authentication_classes = [TokenAuthentication, BasicAuthentication]
    serializer_class = JobApplicationListSerializer
    
    def get_queryset(self):
        return JobApplication.objects.filter(candidate=self.request.user.id)
    