from rest_framework.serializers import Serializer, FileField

class UploadSerializer(Serializer):
    file_uploaded = FileField()
    class Meta:
        fields = ['file_uploaded', 'job_id', 'candidate_name']
    
    def validate(self, data):
        
        return data