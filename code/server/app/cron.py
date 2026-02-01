from datetime import date, timedelta
from scripts.analyse import analyze_resumes, analyze_answers
from app.utils.sync_chat_api import ChatAPI
import os


def everyday():
    today = date.today() + timedelta(hours=5, minutes=30)
    api_key = os.environ.get('GEMINI_API_KEY')
    client = ChatAPI(api_key=api_key, endpoint=None)

    analyze_resumes(today, client)
    analyze_answers(today, client)
