from lipsync import LipSync
from gtts import gTTS
from pydub import AudioSegment

tts = gTTS(
    """
    I am an AI-based interviewer designed to conduct this interview. My purpose is to gather information, assess your qualifications, and facilitate the selection process for this position.
    I will ask you 5 questions. You will have 1 minute to respond to each question. Please ensure that you are in a quiet environment and that you have a stable internet connection.
    Don't worry if you are nervous. Just be yourself and answer the questions to the best of your ability. Good luck!
    Now, let's get started.
    """,
    lang='hi')

tts.save('audio.mp3')

audio = AudioSegment.from_mp3("audio.mp3")

octaves = .1  # For decreasing, octave can be -0.5, -2 etc.
new_sample_rate = int(audio.frame_rate * (2.0 ** octaves))

hipitch_sound = audio._spawn(audio.raw_data, overrides={
                             'frame_rate': new_sample_rate})

hipitch_sound = hipitch_sound.set_frame_rate(44100)

hipitch_sound.export("audio.mp3", format="mp3")


lip = LipSync(checkpoint_path='wav2lip_gan.pth',  # Downloaded weights
              nosmooth=True,
              cache_dir="cache"
              )

lip.sync('video.mp4', 'audio.mp3', 'output/output.mp4')