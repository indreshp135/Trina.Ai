from lipsync import LipSync
from gtts import gTTS
from pydub import AudioSegment

tts = gTTS('What unique skills or perspectives do you bring to this role, and how do you anticipate leveraging them to drive success within our team?', lang='hi')

tts.save('audio.mp3')

audio = AudioSegment.from_mp3("audio.mp3")

audio = audio.speedup(playback_speed=1.22)

octaves = -2 # For decreasing, octave can be -0.5, -2 etc.
new_sample_rate = int(audio.frame_rate * (2.0 ** octaves))

hipitch_sound = audio._spawn(audio.raw_data, overrides={'frame_rate': new_sample_rate})

hipitch_sound = hipitch_sound.set_frame_rate(44100)

audio.export("audio.mp3", format="mp3")


# lip = LipSync(checkpoint_path='wav2lip_gan.pth',  # Downloaded weights
#               nosmooth=True,
#               cache_dir="cache"
#               )

# lip.sync('video.mp4', 'audio.mp3', 'output.mp4')