from google.cloud import storage
import os
import dotenv
import random
import string
import json
import re
import aiohttp
import asyncio

from chat_api import ChatAPI

dotenv.load_dotenv()

def download_all_files(bucket_name, destination_folder):
    """Download all files from the specified Google Cloud Storage bucket to the
    destination folder."""
    storage_client = storage.Client()
    bucket = storage_client.bucket(bucket_name)

    blobs = bucket.list_blobs()

    for blob in blobs:
        destination_file_name = os.path.join(destination_folder, blob.name)

        # Create local path if it doesn't exist
        os.makedirs(os.path.dirname(destination_file_name), exist_ok=True)

        blob.download_to_filename(destination_file_name)
        print(f"Downloaded {blob.name} to {destination_file_name}.")


def extract_text_from_pdfs(folder_path):
    from pypdf import PdfReader

    pdf_files = [f for f in os.listdir(folder_path) if f.endswith(".pdf")]
    pdf_texts = {}
    for pdf_file in pdf_files:
        pdf_id = pdf_file.split(".")[0]
        pdf_path = os.path.join(folder_path, pdf_file)
        pdf = PdfReader(pdf_path)
        pdf_texts[pdf_id] = ""
        for page in pdf.pages:
            pdf_texts[pdf_id] += page.extract_text()
    return pdf_texts


def calculate_confidence_score(results):
    # round off to 2 decimals
    if len(results) == 0:
        return 0
    return round(sum([r["confidence"] for r in results]) / len(results), 2)


def generate_resume_ratings_response(all_analysis, threshold, maxMatches):
    # filter analysis by threshold
    all_analysis = [a for a in all_analysis if a["rating"] >= threshold]

    # sort analysis by rating, if rating is same then by confidence, if confidence is same then technicalKnowledgeRating
    all_analysis = sorted(
        all_analysis,
        key=lambda x: (x["rating"], x["confidence"], x["technicalKnowledgeRating"]),
        reverse=True,
    )

    all_analysis = all_analysis[:maxMatches]

    confidence_score = calculate_confidence_score(all_analysis)

    results = []
    for analysis in all_analysis:
        results.append(
            {
                "id": analysis["id"],
                "path": f"{analysis['id']}.pdf",
                "score": analysis["rating"],
            }
        )

    return {
        "count": len(results),
        "metadata": {"confidenceScore": confidence_score},
        "results": results,
        "status": "success",
    }


def get_bucket_name_from_url(inputPath):
    # sample input: https://console.cloud.google.com/storage/browser/hackathontestdata2024
    # or
    # sample input: https://console.cloud.google.com/storage/browser/hackathontestdata2024/
    # sample output: hackathontestdata2024
    return re.search(r"storage/browser/(.*?)(/|$)", inputPath).group(1)


async def get_open_api_response(chat_api: ChatAPI, pdf_id, pdf_text, context):
    analysis_json = await chat_api.evaluate_resume(pdf_text, context)
    analysis_json = json.loads(analysis_json)
    analysis_json["id"] = pdf_id
    return analysis_json


# get_resume_ratings request mock
async def get_resume_ratings(context, category, threshold, noOfMatches, inputPath):
    chat_api = ChatAPI(
        os.getenv("OPEN_AI_KEY"),
        os.getenv("OPEN_AI_ENDPOINT"),
    )
    bucket_name = get_bucket_name_from_url(inputPath)
    if category == "resume":
        downloads_folder = "".join(
            random.choices(string.ascii_uppercase + string.digits, k=10)
        )
        os.makedirs(downloads_folder, exist_ok=True)
        download_all_files(bucket_name, downloads_folder)
        pdf_texts = extract_text_from_pdfs(downloads_folder)
        all_analysis = []
        tasks = []
        for pdf_id, pdf_text in pdf_texts.items():
            tasks.append(get_open_api_response(chat_api, pdf_id, pdf_text, context))
        all_analysis = await asyncio.gather(*tasks)
        return generate_resume_ratings_response(all_analysis, threshold, noOfMatches)
    else:
        return {}


async def main():
    response = await get_resume_ratings(
        "air handling unit expert",
        "resume",
        0.1,
        3,
        "https://console.cloud.google.com/storage/browser/hackathontestdata2024",
    )
    print(response)


asyncio.run(main())

# response = get_resume_ratings("air handling unit expert", "resume", 0.1, 3, "https://console.cloud.google.com/storage/browser/hackathontestdata2024")
# print(response)
# exit(0)
