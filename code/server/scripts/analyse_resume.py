from app.models import Job, InitialScreening, JobApplication
import json
from app.trylipsync.speech import generate_video
from django.core.files import File
from django.conf import settings
import os
from pathlib import Path
from app.utils.chat_api import ChatAPI


def analyze_resumes(today, client: ChatAPI):
    closing_jobs = Job.objects.filter(closing_date__lt=today)
    print(f'{closing_jobs.count()} jobs have closing date {today}')
    for job in closing_jobs:
        print(f'Fetching resumes for job {job}')
        job_applications = JobApplication.objects.filter(job_id=job)
        for ja in job_applications:
            if (ja.resume_analysis is None):
                print(f'Start resume analysis for job application {ja.ja_id}')
                analysis = client.extract_and_analyse_resume(
                    job.description, ja.resume_contents)
                ja.resume_analysis = analysis
                ja.save()
                print(f'{ja} resume analysed and saved')
                generate_interview_questions_text(job.description, ja, client)

        generate_interview_questions_video()

def generate_interview_questions_text(job_description, ja: JobApplication, client: ChatAPI):
    print('generating interview qn')
    generated_questions = client.generate_interview_questions(job_description, ja.resume_contents)

    questions = json.loads(generated_questions)['questions']

    for qn in questions:
        InitialScreening.objects.create(
            job_application = ja,
            question_text = qn["question"]
        )
    
    print(f'Generated questions text for {ja}')


def generate_interview_questions_video():
    all_qns = InitialScreening.objects.filter()
    i = 0
    BASE_DIR = settings.BASE_DIR
    for qn in all_qns:
        print(f'Generating question videos for {qn}')
        generate_video(qn.question_text, qn.is_id)        
        video_file_path = os.path.join(BASE_DIR,f'app/video_files/{qn.is_id}.mp4')
        with open(video_file_path, 'rb') as file:
            qn.question_video = File(file, name=os.path.basename(video_file_path))
            qn.save()
        
        vtt_file_path = os.path.join(BASE_DIR, f'app/vtt_files/{qn.is_id}.vtt')
        with open(vtt_file_path, 'rb') as file:
            qn.vtt_file = File(file, name=os.path.basename(vtt_file_path))
            qn.save()
        i+=1
    if i == 0:
        print(f'No new videos to generate')
    else:
        print(f'Successfully generated {i} videos')
    video_folder_path = os.path.join(BASE_DIR, 'app/video_files')
    audio_folder_path = os.path.join(BASE_DIR, 'app/audio_files')
    vtt_folder_path = os.path.join(BASE_DIR, 'app/vtt_files')
    clear_files(video_folder_path)
    clear_files(audio_folder_path)
    clear_files(vtt_folder_path)


def clear_files(folder_path):
    folder = Path(folder_path)
    i=0
    for file in folder.iterdir():
        try:
            if file.is_file():
                file.unlink()
                print(f"Deleted file: {file}")
                i+=1
        except Exception as e:
            print(f"Error deleting {file}: {e}")
    
    print(f'Deleted {i} files')
