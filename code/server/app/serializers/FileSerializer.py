from rest_framework.serializers import Serializer, FileField
from rest_framework.exceptions import ValidationError

# 10 MB limit for resumes
RESUME_MAX_BYTES = 10 * 1024 * 1024
RESUME_ALLOWED_TYPES = {'application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'}
RESUME_ALLOWED_EXTENSIONS = {'.pdf', '.docx'}

# 100 MB limit for answer videos
VIDEO_MAX_BYTES = 100 * 1024 * 1024
VIDEO_ALLOWED_TYPES = {'video/mp4', 'video/webm', 'video/quicktime', 'video/x-msvideo'}
VIDEO_ALLOWED_EXTENSIONS = {'.mp4', '.webm', '.mov', '.avi'}


class UploadSerializer(Serializer):
    file_uploaded = FileField()
    class Meta:
        fields = ['file_uploaded', 'job_id']

    def validate(self, data):
        f = data.get('file_uploaded')
        if f:
            import os
            ext = os.path.splitext(f.name)[1].lower()
            if ext not in RESUME_ALLOWED_EXTENSIONS:
                raise ValidationError(
                    f"Unsupported file type '{ext}'. Only PDF and DOCX files are accepted."
                )
            if f.content_type not in RESUME_ALLOWED_TYPES:
                raise ValidationError(
                    f"Unsupported MIME type '{f.content_type}'. Only PDF and DOCX files are accepted."
                )
            if f.size > RESUME_MAX_BYTES:
                raise ValidationError(
                    f"File too large ({f.size} bytes). Maximum allowed size is {RESUME_MAX_BYTES // (1024 * 1024)} MB."
                )
        return data


class UploadAnswerSerializer(Serializer):
    file_uploaded = FileField()
    class Meta:
        fields = ['file_uploaded', 'question_id']

    def validate(self, data):
        f = data.get('file_uploaded')
        if f:
            import os
            ext = os.path.splitext(f.name)[1].lower()
            if ext not in VIDEO_ALLOWED_EXTENSIONS:
                raise ValidationError(
                    f"Unsupported file type '{ext}'. Only MP4, WebM, MOV, and AVI files are accepted."
                )
            if f.content_type not in VIDEO_ALLOWED_TYPES:
                raise ValidationError(
                    f"Unsupported MIME type '{f.content_type}'. Only video files are accepted."
                )
            if f.size > VIDEO_MAX_BYTES:
                raise ValidationError(
                    f"File too large ({f.size} bytes). Maximum allowed size is {VIDEO_MAX_BYTES // (1024 * 1024)} MB."
                )
        return data