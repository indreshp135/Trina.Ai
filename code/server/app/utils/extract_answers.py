from app.models import InitialScreening
import os
import speech_recognition as sr
from pydub import AudioSegment
from celery import shared_task

# Create a recognizer object
recognizer = sr.Recognizer()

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

    with sr.AudioFile(audio_path) as source:
        # Adjust for ambient noise if necessary
        recognizer.adjust_for_ambient_noise(source)

        # Perform speech recognition
        audio_data = recognizer.record(source)

        # Use Wisper to recognize the audio
        try:
            print("Recognizing the audio using Whisper...")
            transcription = recognizer.recognize_whisper(audio_data)

            # Print the transcribed text
            print(transcription)

            ans.answer_text = transcription
            ans.save()
        except sr.UnknownValueError:
            print("Whisper could not understand the audio")
        except sr.RequestError:
            print("Could not request results from Whisper")
