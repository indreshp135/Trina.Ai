import os
from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail
from django.template.loader import render_to_string

def send_email(from_email, to_email, subject, context):
    template_path = "email_Template.html"
    message = Mail(
        from_email = from_email,
        to_emails = to_email,
        subject = subject,
        html_content= render_to_string(template_path, context))
    try:
        sg = SendGridAPIClient(os.environ.get('SENDGRID_API_KEY'))
        print(os.environ.get('SENDGRID_API_KEY'))
        response = sg.send(message)
        print(response.status_code)
        print(response.body)
        print(response.headers)
    except Exception as e:
        print(e)
