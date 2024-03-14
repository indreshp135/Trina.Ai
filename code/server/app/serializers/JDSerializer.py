from rest_framework import serializers
from app.models import JobDescription

class JDListSerializer(serializers.ModelSerializer):
    class Meta:
        model = JobDescription
        fields='__all__'

class JDSerializer(serializers.ModelSerializer):
    
    class Meta:
        model = JobDescription
        fields = '__all__'
    
    def save(self, **kwargs):
        if isinstance(self.validated_data, list):
            return [JobDescription.objects.create(**item) for item in self.validated_data]
        else:
            return JobDescription.objects.create(**self.validated_data)
    
    def validate(self, data):
        if(isinstance(data, list)):
            check_job_id = data[0]['job_id']
            for obj in data:
                if(obj['job_id']!=check_job_id):
                    serializers.ValidationError('Job ids should be uniform')
        
        return data

