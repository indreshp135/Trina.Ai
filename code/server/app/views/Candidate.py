from rest_framework import generics
from rest_framework.decorators import api_view
from drf_yasg.utils import swagger_auto_schema
from drf_yasg import openapi
from django.http import HttpResponse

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
def uploadDrive(request):
    print(request.data)
    return HttpResponse('ok')
