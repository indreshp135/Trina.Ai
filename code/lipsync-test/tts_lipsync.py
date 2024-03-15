from lipsync import LipSync
from gtts import gTTS
from pydub import AudioSegment

tts = gTTS(
    """
    I am an A.I. based interviewer designed to conduct this interview.
    I will ask you 5 questions. You will have 1 minute to respond to each question.
    If you have completed answering the question before the time is up, you can click the red button in the countdown timer to proceed to the next question.
    Don't exit the full-screen mode during the interview. It will stop the interview and you will be disqualified.
    Don't worry if you are nervous. Just be yourself and answer the questions to the best of your ability. Good luck!
    Now, let's get started.
    """,
    lang='hi')

tts.save('audio.mp3')

audio = AudioSegment.from_mp3("audio.mp3")

padding_duration_in_ms = 1000

audio = AudioSegment.silent(duration=padding_duration_in_ms) + audio + AudioSegment.silent(duration=padding_duration_in_ms)

octaves = .1  # For decreasing, octave can be -0.5, -2 etc.
new_sample_rate = int(audio.frame_rate * (2.0 ** octaves))

hipitch_sound = audio._spawn(audio.raw_data, overrides={
                             'frame_rate': new_sample_rate})

hipitch_sound = hipitch_sound.set_frame_rate(44100)

hipitch_sound.export("audio.wav", format="wav")


# lip = LipSync(checkpoint_path='wav2lip_gan.pth',  # Downloaded weights
#               nosmooth=True,
#               cache_dir="cache"
#               )

# lip.sync('video.mp4', 'audio.wav', 'output/starting.mp4')