from app.models import InitialScreening
from app.trylipsync.speech import generate_video
import json
def run():
    
    all_qns = InitialScreening.objects.filter(question_video__isnull=True)
    i = 0
    for qn in all_qns:
        generate_video(qn.question_text, qn.is_id)
        qn.question_video = qn.is_id
        qn.save()
        print(f"Generated {qn.is_id}.mp4")
        i+=1
    if i == 0:
        print(f'No new videos to generate')
    else:
        print(f'Successfully generated {i} videos')



    
