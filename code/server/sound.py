import whisper

model = whisper.load_model("base")  # Change this to your desired model
print("Whisper model loaded.")
transcribe = model.transcribe('timeup.mp4')
print(transcribe)
segments = transcribe['segments']

# add create vtt file
vtt_file_path = 'start.vtt'

with open(vtt_file_path, 'w') as file:
    file.write("WEBVTT\n\n")
    for segment in segments:
        start = segment['start']
        end = segment['end']
        # Format to HH:MM:SS.mmm
        start = f"{int(start/3600):02}:{int((start%3600)/60):02}:{start%60:06.3f}"
        end = f"{int(end/3600):02}:{int((end%3600)/60):02}:{end%60:06.3f}"
        text = segment['text']
        file.write(f"{start} --> {end}\n{text}\n\n")
