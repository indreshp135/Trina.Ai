from rest_framework.serializers import Serializer, FileField

class UploadSerializer(Serializer):
    file_uploaded = FileField()
    class Meta:
        fields = ['file_uploaded', 'job_id']
    
    def validate(self, data):
        
        return data
    
class UploadAnswerSerializer(Serializer):
    file_uploaded = FileField()
    class Meta:
        fields = ['file_uploaded', 'question_id']
    
    def validate(self, data):
        
        return data