from lipsync import LipSync
from gtts import gTTS
from pydub import AudioSegment

tts = gTTS('What unique skills or perspectives do you bring to this role, and how do you anticipate leveraging them to drive success within our team?', lang='hi')

tts.save('audio.mp3')

audio = AudioSegment.from_mp3("audio.mp3")

speededup = audio.speedup(playback_speed=1.22)

speededup.export("audio.mp3", format="mp3")


lip = LipSync(checkpoint_path='wav2lip_gan.pth',  # Downloaded weights
              nosmooth=True,
              cache_dir="cache"
              )

lip.sync('video.mp4', 'audio.mp3', 'output.mp4')