from google.cloud import storage
import os
import random
import string
import json
import re
import asyncio
from scripts.analyse import clear_files
from app.utils.chat_api import ChatAPI
import shutil


def clearPdfDir(folder_path):
    try:
        shutil.rmtree(folder_path)
        print(f"Folder '{folder_path}' successfully deleted.")
    except OSError as e:
        print(f"Error: {folder_path} : {e.strerror}")


def download_files_from_bucket(bucket_name, destination_folder):
    storage_client = storage.Client()
    bucket = storage_client.bucket(bucket_name)

    blobs = bucket.list_blobs(delimiter="/")
    for blob in blobs:
        if bool(re.match(r".*\.pdf$", blob.name)):
            destination_file_name = os.path.join(destination_folder, blob.name)

            # Create local path if it doesn't exist
            os.makedirs(os.path.dirname(destination_file_name), exist_ok=True)
            print(destination_file_name)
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


def prepare_response_for_resume_ratings(
    all_analysis, threshold, maxMatches, downloads_folder
):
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
    clearPdfDir(downloads_folder)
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


async def get_openai_response(chat_api: ChatAPI, pdf_id, pdf_text, context):
    analysis_json = await chat_api.evaluate_resume(pdf_text, context)
    analysis_json = json.loads(analysis_json)
    analysis_json["id"] = pdf_id
    return analysis_json


async def get_openai_response_for_jd(chat_api: ChatAPI, pdf_id, pdf_text, context):
    analysis_json = await chat_api.evaluate_jd(context, pdf_text)
    analysis_json = json.loads(analysis_json)
    analysis_json["id"] = pdf_id
    return analysis_json


# get_resume_ratings request mock
async def get_ratings(context, category, threshold, noOfMatches, inputPath):
    bucket_name = get_bucket_name_from_url(inputPath)
    chat_api = ChatAPI(
        os.getenv("OPEN_AI_KEY"),
        os.getenv("OPEN_AI_ENDPOINT"),
    )
    if category == "resume":
        downloads_folder = "".join(
            random.choices(string.ascii_uppercase + string.digits, k=10)
        )
        os.makedirs(downloads_folder, exist_ok=True)
        download_files_from_bucket(bucket_name, downloads_folder)
        pdf_texts = extract_text_from_pdfs(downloads_folder)
        all_analysis = []
        tasks = []
        for pdf_id, pdf_text in pdf_texts.items():
            tasks.append(get_openai_response(chat_api, pdf_id, pdf_text, context))
        all_analysis = await asyncio.gather(*tasks)
        return prepare_response_for_resume_ratings(
            all_analysis, threshold, noOfMatches, downloads_folder
        )
    elif category == "job":
        downloads_folder = "".join(
            random.choices(string.ascii_uppercase + string.digits, k=10)
        )
        os.makedirs(downloads_folder, exist_ok=True)
        download_files_from_bucket(bucket_name, downloads_folder)
        pdf_texts = extract_text_from_pdfs(downloads_folder)
        all_analysis = []
        tasks = []
        for pdf_id, pdf_text in pdf_texts.items():
            tasks.append(get_openai_response_for_jd(chat_api, pdf_id, pdf_text, context))
        all_analysis = await asyncio.gather(*tasks)
        return prepare_response_for_resume_ratings(
            all_analysis, threshold, noOfMatches, downloads_folder
        )
    else:
        # raise value exception
        raise ValueError("Bad Request Please check category should be either resume or job!")
    
