from rest_framework.decorators import parser_classes, action
from app.utils.ping_utils import get_resume_ratings
from django.http import HttpResponse, JsonResponse
from drf_yasg import openapi
from drf_yasg.utils import swagger_auto_schema
from adrf.decorators import api_view
@swagger_auto_schema(
    method="POST",
    operation_id="upload_drive",
    request_body=
        openapi.Schema(
            type=openapi.TYPE_OBJECT,
            required=["drive"],
            properties={
                'context': openapi.Schema(type=openapi.TYPE_STRING),
                'category': openapi.Schema(type=openapi.TYPE_STRING),
                'threshold': openapi.Schema(type=openapi.TYPE_NUMBER),
                'noOfMatches': openapi.Schema(type=openapi.TYPE_NUMBER),
                'inputPath': openapi.Schema(type=openapi.TYPE_STRING)
            }
        ),

    responses={
        200: "upload successful",
        404: "drive invalid",
    },
)
@api_view(["POST"])

async def PingFunc(request):

    try:
        context = request.data['context']
        category = request.data['category']
        threshold = request.data['threshold']
        noOfMatches = request.data['noOfMatches']
        inputPath = request.data['inputPath']

        response = await get_resume_ratings(context, category, threshold, noOfMatches, inputPath)

        print(response)
        return JsonResponse(response)
    
    except ValueError:
        
        raise 





