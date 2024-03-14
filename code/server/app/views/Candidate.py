from rest_framework import generics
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

class UploadResume(generics.CreateAPIView):
    serializer_class = UploadSerializer
    parser_classes= (MultiPartParser, FormParser)
    def list(self, request):
        return Response("GET API")
    
    @swagger_auto_schema(
        request_body=openapi.Schema(
            type=openapi.TYPE_OBJECT,
            required=['file'],
            properties={
                'file': openapi.Schema(type=openapi.TYPE_STRING, format=openapi.FORMAT_BINARY),
            },
        ),
        responses={200: 'Success'},
    )
    def post(self, request):
        file_uploaded = request.FILES.get('file_uploaded')
        ocrInstance = ResumeOcr()

        extracted_text = ocrInstance.text_from_pdf(file_uploaded.read())
        content_type = file_uploaded.content_type

        print(extracted_text)
        
        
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






