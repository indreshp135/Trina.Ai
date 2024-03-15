import moviepy.editor as moviepy
clip = moviepy.VideoFileClip("myanswer.webm")
clip.audio.write_audiofile("answeraudio.wav")