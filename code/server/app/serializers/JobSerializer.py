from rest_framework import serializers
from app.models import Job
import random
from datetime import datetime
from app.utils.enums import Location


class JobListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Job
        fields = '__all__'


class JobSerializer(serializers.ModelSerializer):
    class Meta:
        model = Job
        fields = ["lob", "title", "location", "description", "closing_date"]

    def save(self, **kwargs):
        random_number = ''.join([str(random.randint(0, 9)) for _ in range(6)])

        job_code = self.validated_data['lob']+'-'+random_number

        return Job.objects.create(
            lob=self.validated_data['lob'],
            title=self.validated_data['title'],
            location=self.validated_data['location'],
            job_code=job_code,
            created_at=datetime.now(),
            description=self.validated_data['description'],
            closing_date=self.validated_data['closing_date']
        )
