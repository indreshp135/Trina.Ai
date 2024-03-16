from rest_framework.decorators import parser_classes, action
from app.utils.ping_utils import get_ratings
from django.http import HttpResponse, JsonResponse
from drf_yasg import openapi
from drf_yasg.utils import swagger_auto_schema
from adrf.decorators import api_view
import psutil
from django.db import connections
import time
from asgiref.sync import sync_to_async


@swagger_auto_schema(
    method="POST",
    operation_id="upload_drive",
    request_body=openapi.Schema(
        type=openapi.TYPE_OBJECT,
        required=["drive"],
        properties={
            "context": openapi.Schema(type=openapi.TYPE_STRING),
            "category": openapi.Schema(type=openapi.TYPE_STRING),
            "threshold": openapi.Schema(type=openapi.TYPE_NUMBER),
            "noOfMatches": openapi.Schema(type=openapi.TYPE_NUMBER),
            "inputPath": openapi.Schema(type=openapi.TYPE_STRING),
        },
    ),
    responses={
        200: "upload successful",
        404: "drive invalid",
    },
)
@api_view(["POST", "GET"])
async def PingFunc(request):
    if request.method == "GET":
        return await GetPing()
    else:
        try:
            context = request.data["context"]
            category = request.data["category"]
            threshold = request.data["threshold"]
            noOfMatches = request.data["noOfMatches"]
            inputPath = request.data["inputPath"]

            response = await get_ratings(
                context, category, threshold, noOfMatches, inputPath
            )

            print(response)
            return JsonResponse(response)

        except ValueError as e:
            # 400 error with message
            return JsonResponse({"status": str(e)}, status=400)


@sync_to_async
def GetPing():
    # use psutil to get information
    cpu_usage = psutil.cpu_percent()
    memory_usage = psutil.virtual_memory().percent
    # check database status and response time

    data = {}
    for conn in connections.all():
        # Get the database alias
        alias = conn.alias

        # Check if the database is available
        try:
            conn.cursor().execute("SELECT 1;")
            available = True
        except Exception as e:
            available = False
            data[alias] = {"available": available, "error": str(e)}
            continue

        # Measure the response time
        start_time = time.time()
        conn.cursor().execute("SELECT 1;")
        response_time = time.time() - start_time

        # convert to ms
        response_time = response_time * 1000
        # round to 2 decimal places
        response_time = round(response_time, 2)

        data[alias] = {
            "connection": "available" if available else "unavailable",
            "responseTime": f"{response_time} ms",
        }

    # get first or empty of data
    database = data.get("default", {})

    # predict aure open ai status, "online" or "offline"
    azure_open_ai_status = "online"

    response_json = {
        "status": "healthy",
        "dependencies": {
            "modelAPIS": {"AzureOpenAI": azure_open_ai_status},
            "database": database,
            "memory": {"usage": f"{memory_usage}%"},
            "cpu": {"usage": f"{cpu_usage}%"},
        },
    }
    return JsonResponse(response_json)
