from app.trylipsync.lipsync import LipSync
from gtts import gTTS
from pydub import AudioSegment
import os
from django.conf import settings
import sys

def generate_video(qn, fileName):

    tts = gTTS(
        qn,
        lang='hi')
    
    BASE_DIR = settings.BASE_DIR
    audio_file_path = os.path.join(BASE_DIR,f'app/audio_files/{fileName}.mp3')
    video_file_path = os.path.join(BASE_DIR,f'app/video_files/{fileName}.mp4')
    interviewer_path = os.path.join(BASE_DIR,'app/interviewer/video.mp4')
    checkpoint_path = os.path.join(BASE_DIR,'app/trylipsync/wav2lip_gan.pth')
    cache_dir = os.path.join(BASE_DIR,"app/trylipsync/cache")
    
    tts.save(audio_file_path)

    audio = AudioSegment.from_mp3(audio_file_path)

    padding_duration_in_ms = 1000

    audio = AudioSegment.silent(duration=padding_duration_in_ms) + \
        audio + AudioSegment.silent(duration=padding_duration_in_ms)

    octaves = .1  # For decreasing, octave can be -0.5, -2 etc.
    new_sample_rate = int(audio.frame_rate * (2.0 ** octaves))

    hipitch_sound = audio._spawn(audio.raw_data, overrides={
        'frame_rate': new_sample_rate})

    hipitch_sound = hipitch_sound.set_frame_rate(44100)

    hipitch_sound.export(audio_file_path, format="mp3")

    lip = LipSync(checkpoint_path=checkpoint_path,  # Downloaded weights
                  nosmooth=True,
                  cache_dir=cache_dir
                  )

    lip.sync(interviewer_path, audio_file_path, video_file_path)

