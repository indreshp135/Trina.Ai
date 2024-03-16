from app.models import Job, InitialScreening, JobApplication
import json
from app.trylipsync.speech import generate_video
from django.core.files import File
from django.conf import settings
import os
from pathlib import Path
from app.utils.chat_api import ChatAPI
from .email import send_email

from datetime import timedelta


def analyze_resumes(today, client: ChatAPI):
    closing_jobs = Job.objects.filter(closing_date__lt=today)
    print(f'{closing_jobs.count()} jobs have closing date {today}')
    for job in closing_jobs:
        print(f'Fetching resumes for job {job}')
        job_applications = JobApplication.objects.filter(job_id=job)
        for ja in job_applications:
            if not ja.resume_analysis:
                print(f'Start resume analysis for job application {ja.ja_id}')
                analysis = client.extract_and_analyse_resume(
                    job.description, ja.resume_contents)
                ja.resume_analysis = analysis
                ja.save()
                print(f'{ja} resume analysed and saved')
                generate_interview_questions_text(job.description, ja, client)
                context = {
                    'name': ja.candidate.username,
                    'link': os.environ.get('FRONTEND_URL', 'http://localhost:5173') + '/interview/' + str(ja.ja_id)
                }
                from_email = "sgokulraj1525@gmail.com"
                to_email = ja.candidate.email
                subject = "Invitation to next round of interview"
        
                send_email(from_email, to_email, subject, context)

        generate_interview_questions_video()


def generate_interview_questions_text(job_description, ja: JobApplication, client: ChatAPI):
    print('generating interview qn')
    generated_questions = client.generate_interview_questions(
        job_description, ja.resume_contents)

    questions = json.loads(generated_questions)['questions']

    for qn in questions:
        InitialScreening.objects.create(
            job_application=ja,
            question_text=qn["question"]
        )

    print(f'Generated questions text for {ja}')


def generate_interview_questions_video():
    all_qns = InitialScreening.objects.filter()
    i = 0
    BASE_DIR = settings.BASE_DIR
    for qn in all_qns:
        if not qn.question_video:
            print(f'Generating question videos for {qn}')
            generate_video(qn.question_text, qn.is_id)
            video_file_path = os.path.join(
                BASE_DIR, f'app/video_files/{qn.is_id}.mp4')
            with open(video_file_path, 'rb') as file:
                qn.question_video = File(
                    file, name=os.path.basename(video_file_path))
                qn.save()

            vtt_file_path = os.path.join(
                BASE_DIR, f'app/vtt_files/{qn.is_id}.vtt')
            with open(vtt_file_path, 'rb') as file:
                qn.vtt_file = File(file, name=os.path.basename(vtt_file_path))
                qn.save()
            i += 1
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
    i = 0
    for file in folder.iterdir():
        try:
            if file.is_file():
                file.unlink()
                print(f"Deleted file: {file}")
                i += 1
        except Exception as e:
            print(f"Error deleting {file}: {e}")

    print(f'Deleted {i} files')


def analyze_answers(today, client: ChatAPI):
    print(f'Analyzing answers for {today}')
    jas = JobApplication.objects.filter(
        job_id__closing_date__lt=today - timedelta(days=2))

    print(f'Found {jas.count()} job applications whose interviews are due')

    for ja in jas:
        question_with_answers = ''
        iss = InitialScreening.objects.filter(job_application=ja)
        print(f'Analyzing answers for {ja}')
        print(f'Found {iss.count()} initial screenings for {ja}')
        for is_ in iss:
            if is_.answer_text:
                question_with_answers += f"Q: {is_.question_text}\nA: {is_.answer_text}\n"
                # print(f'Question with answers for {is_} is {question_with_answers}')
        print(f'Question with answers for {ja} is {question_with_answers}')
        if question_with_answers != '':
            print(f'Analyzing answers for {ja}')
            answers = client.evaluate_interview_answers(question_with_answers)
            ja.answer_analysis = answers
            ja.save()
            print(f'Answers for {ja} saved')
