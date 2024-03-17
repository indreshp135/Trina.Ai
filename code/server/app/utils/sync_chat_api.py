from openai import AzureOpenAI as OpenAI
import re
import os


# decorator to extract json from the response
def extract_json(func):
    def wrapper(*args, **kwargs):
        response = func(*args, **kwargs)
        print("response", response)
        # use regex to get everything between { and } including new lines
        json_data = re.search(r"{.*}", response, re.DOTALL)
        print("data_group", json_data.group())
        if json_data:
            return json_data.group()
        else:
            return "{}"

    return wrapper


# get all the schema from the schema folder
def get_all_schema():
    schema_list = [
        "resume_and_analysis",
        "interview_questions",
        "interview_analysis",
        "analysis",
        "jd_analysis",
    ]
    schemas = {}
    for schema in schema_list:
        with open(f"{os.path.dirname(__file__)}/schema/{schema}.json", "r") as f:
            schemas[schema] = f.read()
    return schemas


class ChatAPI:
    def __init__(self, api_key, endpoint) -> None:
        self.client = OpenAI(
            api_key=api_key, azure_endpoint=endpoint, api_version="2024-02-15-preview"
        )
        self.schemas = get_all_schema()

    @extract_json
    def extract_and_analyse_resume(self, job_description, resume_text):
        schema = self.schemas["resume_and_analysis"]
        completion = self.client.chat.completions.create(
            model="tvk",
            messages=[
                {
                    "role": "system",
                    "content": "You are a helpful assistant who can analyze resumes and job descriptions to help identify the best candidates for a job.",
                },
                {"role": "user", "content": f"Job Description: {job_description}"},
                {"role": "user", "content": f"Resume: {resume_text}"},
                {
                    "role": "user",
                    "content": f"""Given the attached resume, extract relevant information and assess the candidate's suitability for the position.
                    Highlight relevant skills, experience, and qualifications. Provide an overall rating on a scale of 1-10.
                    Do not include any explanations, only provide a RFC8259 compliant JSON response following this schema (use the schema to generate the json object) without deviation:
                    {schema}
                    The Json Response:    
                    """,
                },
            ],
        )

        completion.usage.total_tokens
        return completion.choices[0].message.content

    @extract_json
    def generate_interview_questions(self, job_description, resume_text):
        schema = self.schemas["interview_questions"]
        completion = self.client.chat.completions.create(
            model="tvk",
            messages=[
                {
                    "role": "system",
                    "content": "You are a helpful assistant who can generate interview questions for a remote video interview based on a job description and a resume. The questions should be easy given the experience mentioned in their resume, and they should be answerable within 30 seconds.",
                },
                {"role": "user", "content": f"Job Description: {job_description}"},
                {"role": "user", "content": f"Resume: {resume_text}"},
                {
                    "role": "user",
                    "content": f"""Given the attached resume, generate 3 technical interview and 3 non-technical questions based on the candidate's suitability for the position.
                    Do not include any explanations, only provide a RFC8259 compliant JSON response following this schema (use the schema to generate the json object) without deviation:
                    {schema}
                    The Json Response:    
                    """,
                },
            ],
        )

        return completion.choices[0].message.content

    @extract_json
    def evaluate_interview_answers(self, questions_and_answers):
        schema = self.schemas["interview_analysis"]
        completion = self.client.chat.completions.create(
            model="tvk",
            messages=[
                {
                    "role": "system",
                    "content": "You are a helpful assistant who can evaluate interview answers based on a set of interview questions.",
                },
                {
                    "role": "user",
                    "content": f"Questions and Answers: {questions_and_answers}",
                },
                {
                    "role": "user",
                    "content": f"""Given the questions and anwers to the interview, evaluate the candidate's answers to the interview questions.
                    Do not include any explanations, only provide a RFC8259 compliant JSON response following this schema (use the schema to generate the json object) without deviation:
                    {schema}
                    The Json Response:    
                    """,
                },
            ],
        )

        return completion.choices[0].message.content
