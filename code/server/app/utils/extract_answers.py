from app.models import InitialScreening
import os
import subprocess
from pydub import AudioSegment
import whisper
from celery import shared_task


@shared_task
def extract_answers(id):
    ans = InitialScreening.objects.get(is_id=id)

    answer_video = ans.answer_video.path
    print(ans.answer_video.name)

    audio_path = os.path.join(os.path.dirname(
        answer_video), ans.answer_video.name.split('/')[1].split('.')[0] + '.wav')
    
    print("audio path", audio_path)

    # Use a list of args (shell=False) to prevent command injection via filenames.
    subprocess.run(["ffmpeg", "-i", answer_video, "-vn", audio_path], check=True)

    # pad audio with silence
    audio = AudioSegment.from_wav(audio_path)

    padding_duration_in_ms = 300

    audio = AudioSegment.silent(duration=padding_duration_in_ms) + \
        audio + AudioSegment.silent(duration=padding_duration_in_ms)

    audio.export(audio_path, format="wav")
    
    print("audio exported")

    try:
        model = whisper.load_model("base")
        print("audio path", audio_path)
        transcription = model.transcribe(audio_path)
        print("transcription done", transcription)
        print(transcription)

        ans.answer_text = transcription['text']
        ans.save()

    except Exception as e:
        print("Could not request results from Whisper", e)
