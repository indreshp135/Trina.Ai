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
from pypdf import PdfReader
import docx2txt
import requests
import xml.etree.ElementTree as ET
def clearPdfDir(folder_path):
    try:
        shutil.rmtree(folder_path)
        print(f"Folder '{folder_path}' successfully deleted.")
    except OSError as e:
        print(f"Error: {folder_path} : {e.strerror}")


def extract_bucket_and_folder(url):
    # Regular expression pattern to extract bucket and folder from the URL
    pattern = r"https://console.cloud.google.com/storage/browser/([^/]+)/?(.*)?"
    match = re.match(pattern, url)

    if match:
        bucket_name = match.group(1)
        folder_path = match.group(2)
        if folder_path:
            folder_path += "/"
        return bucket_name, folder_path
    else:
        raise ValueError("Invalid Google Cloud Storage URL")
def download_files_from_azure_bucket(url, downloads_folder):
    response = requests.get(url)
    xml_data = response.content

# Parse the XML data
    root = ET.fromstring(xml_data)

    # Iterate over the blobs (elements or nodes)
    for blob in root.iter():
        
        if(blob.tag=='Url'):
            fileName = blob.text.split('/')[-1]
            if fileName.name.endswith((".docx", ".doc", ".pdf")):
                resp = requests.get(blob.text)
                if resp.status_code == 200:
                    pdf_data = resp.content
                    
                    with open(f'{downloads_folder}/{fileName}', "wb") as pdf_file:
                        pdf_file.write(pdf_data)

def download_files_from_google_bucket(bucket_name, folder_path, destination_folder):
    # Set up the client
    client = storage.Client()

    # Get the bucket
    bucket = client.get_bucket(bucket_name)

    # Get the blob (file) objects within the specified folder
    blobs = bucket.list_blobs(prefix=folder_path)

    # Iterate through the blobs and download the desired file types
    for blob in blobs:
        if blob.name.endswith((".docx", ".doc", ".pdf")):
            file_name = blob.name.split("/")[-1]
            print(f"Downloading: {file_name}")
            blob.download_to_filename(destination_folder + '/' + file_name)

def extract_text_from_files(folder_path):
    files = [f for f in os.listdir(folder_path)]
    pdf_texts = {}
    for file_name in files:
        file_extention = file_name.split(".")[-1]
        file_path = os.path.join(folder_path, file_name)
        if file_extention.startswith("doc"):
            try:
                pdf_texts[file_name] = docx2txt.process(file_path) or ""
            except Exception as e:
                # .doc (binary) not supported by docx2txt; only .docx is
                print(f"Could not extract text from {file_name}: {e}")
                pdf_texts[file_name] = ""
        else:
            pdf = PdfReader(file_path)
            pdf_texts[file_name] = ""
            for page in pdf.pages:
                pdf_texts[file_name] += page.extract_text()
    return pdf_texts


def calculate_confidence_score(results):
    # round off to 2 decimals
    if len(results) == 0:
        return 0
    return round(sum([r["score"] for r in results]) / len(results), 2)


def prepare_response_for_resume_ratings(
    all_analysis, threshold, maxMatches, downloads_folder
):
    # remove None values from analysis
    all_analysis = [a for a in all_analysis if a is not None]

    # # filter analysis by threshold
    # all_analysis = [a for a in all_analysis if a["rating"] >= threshold]

    # sort analysis by rating, if rating is same then by confidence, if confidence is same then technicalKnowledgeRating
    
    # print(all_analysis)
    all_analysis = sorted(
        all_analysis,
        key=lambda x: (x["rating"], x["technicalKnowledgeRating"], x["confidence"]),
        reverse=True,
    )

    # all_analysis = all_analysis[:maxMatches]
    # return a mazimum of three matches only
    all_analysis = all_analysis[:3]

    # calculate confidence score with only top 3
    

    results = []
    for analysis in all_analysis:
        results.append(
            {
                "id": analysis["file_name"].split(".")[0],
                "path": analysis["file_name"],
                "score": analysis["rating"],
            }
        )
    clearPdfDir(downloads_folder)
    confidence_score = calculate_confidence_score(results[:3])
    return {
        "count": len(results),
        "metadata": {"confidenceScore": confidence_score},
        "results": results,
        "status": "success",
    }


async def get_openai_response(chat_api: ChatAPI, file_name, pdf_text, context):
    try:
        print('analyzing resume: ', file_name)
        analysis_json = await chat_api.evaluate_resume(pdf_text, context)
        # return none if none
        if analysis_json is None:
            return None

        # analysis_json = json.loads(analysis_json)
        analysis_json["file_name"] = file_name
        print('analysis done: ', file_name)
        return analysis_json
    except Exception as e:
        print(f"Error: {e}")
        return None


async def get_openai_response_for_jd(chat_api: ChatAPI, file_name, pdf_text, context):
    try:
        print('analyzing resume: ', file_name)
        analysis_json = await chat_api.evaluate_jd(context, pdf_text)
        # return none if none
        if analysis_json is None:
            return None

        # analysis_json = json.loads(analysis_json)
        analysis_json["file_name"] = file_name
        print('analysis done: ', file_name)
        return analysis_json
    except Exception as e:
        print(f"Error: {e}")
        return None


# get_resume_ratings request mock
async def get_ratings(context, category, threshold, noOfMatches, inputPath):
    google_storage_pattern = r'console\.cloud\.google'
    azure_storage_pattern = r'core\.windows\.net'

    if(re.search(google_storage_pattern, inputPath)):
        bucket_name, folder_path = extract_bucket_and_folder(inputPath)
        storage_company='google'
    elif(re.search(azure_storage_pattern, inputPath)):
        storage_company='azure'
    chat_api = ChatAPI(
        api_key=os.getenv("GEMINI_API_KEY"),
        endpoint=None,
    )
    if category == "resume":
        downloads_folder = "".join(
            random.choices(string.ascii_uppercase + string.digits, k=10)
        )
        os.makedirs(downloads_folder, exist_ok=True)
        #print(downloads_folder)
        if(storage_company=='google'):
            download_files_from_google_bucket(bucket_name, folder_path, downloads_folder)
        elif(storage_company=='azure'):
            download_files_from_azure_bucket(inputPath, downloads_folder)

        pdf_texts = extract_text_from_files(downloads_folder)
        #print(pdf_texts)
        all_analysis = []
        tasks = []
        for file_name, pdf_text in pdf_texts.items():
            tasks.append(get_openai_response(chat_api, file_name, pdf_text, context))
        all_analysis = await asyncio.gather(*tasks)
        return prepare_response_for_resume_ratings(
            all_analysis, threshold, noOfMatches, downloads_folder
        )
    elif category == "job":
        downloads_folder = "".join(
            random.choices(string.ascii_uppercase + string.digits, k=10)
        )
        os.makedirs(downloads_folder, exist_ok=True)
        if(storage_company=='google'):
            download_files_from_google_bucket(bucket_name, folder_path, downloads_folder)
        elif(storage_company=='azure'):
            download_files_from_azure_bucket(inputPath, downloads_folder)
        pdf_texts = extract_text_from_files(downloads_folder)
        all_analysis = []
        tasks = []
        for file_name, pdf_text in pdf_texts.items():
            tasks.append(
                get_openai_response_for_jd(chat_api, file_name, pdf_text, context)
            )
        all_analysis = await asyncio.gather(*tasks)
        return prepare_response_for_resume_ratings(
            all_analysis, threshold, noOfMatches, downloads_folder
        )
    else:
        # raise value exception
        raise ValueError(
            "Bad Request Please check category should be either resume or job!"
        )
