from app.models import Job, InitialScreening
import json
from app.trylipsync.speech import generate_video
from django.core.files import File
from django.conf import settings
import os
from pathlib import Path

def analyze_resumes(today, client):
    closing_jobs = Job.objects.filter(closing_date = today)
    print(f'{closing_jobs.count()} jobs have closing date {today}')
    for job in closing_jobs:
        print(f'Fetching resumes for job {job}')
        job_applications = job.job_applications.all()
        job_description = job.job_descriptions.all()[0]
        for ja in job_applications:
            if(ja.resume_analysis is None):
                print(f'Start resume analysis for job application {ja.ja_id}')
                analysis = client.extract_and_analyse_resume(job_description.description, ja.resume_contents)
                ja.resume_analysis = analysis
                ja.save()
                print(f'{ja} resume analysed and saved')
                generate_interview_questions_text(job_description, ja, client)
        
        generate_interview_questions_video()


def generate_interview_questions_text(job_description, ja, client):
    print('generating interview qn')
    generated_questions = client.generate_interview_questions(job_description.description, ja.resume_contents)

    questions = json.loads(generated_questions)['questions']

    for qn in questions:
        InitialScreening.objects.create(
            job_application = ja,
            question_text = qn["question"]
        )
    
    print(f'Generated questions text for {ja}')

def generate_interview_questions_video():
    all_qns = InitialScreening.objects.filter(question_video='')
    i = 0
    BASE_DIR = settings.BASE_DIR
    for qn in all_qns:
        print(f'Generating question videos for {qn}')
        generate_video(qn.question_text, qn.is_id)        
        video_file_path = os.path.join(BASE_DIR,f'app/video_files/{qn.is_id}.mp4')
        with open(video_file_path, 'rb') as file:
            qn.question_video = File(file, name=os.path.basename(video_file_path))
            qn.save()
        print(f"Generated {qn.is_id}.mp4")
        i+=1
    if i == 0:
        print(f'No new videos to generate')
    else:
        print(f'Successfully generated {i} videos')
    video_folder_path = os.path.join(BASE_DIR, 'app/video_files')
    clear_video_files(video_folder_path)
    

def clear_video_files(folder_path):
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







