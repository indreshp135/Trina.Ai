from app.models import InitialScreening
import os
from pydub import AudioSegment
import whisper
from celery import shared_task

model = whisper.load_model("base")  # Change this to your desired model


@shared_task
def extract_answers(id):
    ans = InitialScreening.objects.get(is_id=id)

    answer_video = ans.answer_video.path
    print(ans.answer_video.name)

    audio_path = os.path.join(os.path.dirname(
        answer_video), ans.answer_video.name.split('/')[1].split('.')[0] + '.wav')

    os.system(f"ffmpeg -i {answer_video} -vn {audio_path}")

    # pad audio with silence
    audio = AudioSegment.from_wav(audio_path)

    padding_duration_in_ms = 300

    audio = AudioSegment.silent(duration=padding_duration_in_ms) + \
        audio + AudioSegment.silent(duration=padding_duration_in_ms)

    audio.export(audio_path, format="wav")

    try:
        transcription = model.transcribe(audio_path)['text']

        print(transcription)

        ans.answer_text = transcription
        ans.save()

    except:
        print("Could not request results from Whisper")
