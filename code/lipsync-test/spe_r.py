import speech_recognition as sr

# Create a recognizer object
recognizer = sr.Recognizer()

# Path to the WAV file
file_path = "audio.wav"

# Use the AudioFile class to load the WAV file
with sr.AudioFile(file_path) as source:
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
    except sr.UnknownValueError:
        print("Whisper could not understand the audio")
    except sr.RequestError:
        print("Could not request results from Whisper")