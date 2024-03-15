from app.trylipsync.lipsync import LipSync
from gtts import gTTS
from pydub import AudioSegment


def generate_video(qn, fileName):

    tts = gTTS(
        qn,
        lang='hi')

    tts.save(f'app/audio_files/{fileName}.mp3')

    audio = AudioSegment.from_mp3(f'app/audio_files/{fileName}.mp3')

    padding_duration_in_ms = 1000

    audio = AudioSegment.silent(duration=padding_duration_in_ms) + \
        audio + AudioSegment.silent(duration=padding_duration_in_ms)

    octaves = .1  # For decreasing, octave can be -0.5, -2 etc.
    new_sample_rate = int(audio.frame_rate * (2.0 ** octaves))

    hipitch_sound = audio._spawn(audio.raw_data, overrides={
        'frame_rate': new_sample_rate})

    hipitch_sound = hipitch_sound.set_frame_rate(44100)

    hipitch_sound.export(f'app/audio_files/{fileName}.mp3', format="mp3")

    lip = LipSync(checkpoint_path='app/trylipsync/wav2lip_gan.pth',  # Downloaded weights
                  nosmooth=True,
                  cache_dir="app/trylipsync/cache"
                  )
    video = 'app/interviewer/video.mp4'
    audio_file = f'app/audio_files/{fileName}.mp3'
    video_file = f'app/video_files/{fileName}.mp4'
    lip.sync(video, audio_file, video_file)
