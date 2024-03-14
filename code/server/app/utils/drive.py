
import os
import requests
import json
from app.utils.ocr import ResumeOcr
def pdf_list_from_drive(drive_link):
    api_key = os.environ.get('DRIVE_APIKEY')
    try:
        split_url = drive_link.split('/')
        folder_id = split_url[-1]
        response = requests.get(
            f'https://www.googleapis.com/drive/v3/files',
            params={
                'q': f"'{folder_id}' in parents",
                'fields': 'files(id, name, mimeType)',
                'key': api_key
            }
        )

        if response.status_code == 200:
            files_list = response.json().get('files', [])
            files_list = [file for file in files_list if file['mimeType']=="application/pdf"]
            return files_list        
        else:
            print("An error occurred:", response.text)
            return [{'error': response.text}]
    except Exception as e:
        print("Error occured", str(e))
        return [{'error': str(e)}]

def content_from_drive_file(fileId):
    api_key = os.environ.get('DRIVE_APIKEY')
    try:
        response = requests.get(f'https://www.googleapis.com/drive/v3/files/{fileId}',
            params={
                'alt': 'media',
                'key': api_key
            }
            )
        if response.status_code == 200:
            ocrInstance = ResumeOcr()
            extracted_text = ocrInstance.text_from_pdf(response.content)
            print(extracted_text)
        
        else:
            print(f"error {response.text}")
    except Exception as e:
        print("Error occured", str(e))
        #return [{'error': str(e)}] 