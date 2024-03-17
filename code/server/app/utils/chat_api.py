from openai import AsyncAzureOpenAI as OpenAI
import re
import os


# decorator to extract json from the response
def extract_json(func):
    async def wrapper(*args, **kwargs):
        response = await func(*args, **kwargs)
        # append args and response to a file
        with open("openai_responses.txt", "a") as f:
            f.write(f"Args: {args}\nResponse: {response}\n\n")
        # use regex to get everything between { and } including new lines
        print(response)
        # use regex to get everything between { and } including new lines
        json_data = re.search(r"{.*}", response, re.DOTALL)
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
    async def extract_and_analyse_resume(self, job_description, resume_text):
        schema = self.schemas["resume_and_analysis"]
        completion = await self.client.chat.completions.create(
            model="tvk",
            messages=[
                {
                    "role": "system",
                    "content": "You are a helpful assistant who can analyze resumes and job descriptions to help identify the best candidates for a job.",
                },
                {
                    "role": "user",
                    "content": f"Given the attached resume, extract relevant information and assess the candidate's suitability for the position. Highlight relevant skills, experience, and qualifications. Provide an overall rating on a scale of 1-10. Return the data strictly as JSON object according to this schema without any extra text like an API would: {schema}",
                },
                {"role": "user", "content": f"Job Description: {job_description}"},
                {"role": "user", "content": f"Resume: {resume_text}"},
            ],
        )

        completion.usage.total_tokens
        return completion.choices[0].message.content

    @extract_json
    async def generate_interview_questions(self, job_description, resume_text):
        schema = self.schemas["interview_questions"]
        completion = await self.client.chat.completions.create(
            model="tvk",
            messages=[
                {
                    "role": "system",
                    "content": "You are a helpful assistant who can generate interview questions for a remote video interview based on a job description and a resume. The questions should be easy given the experience mentioned in their resume, and they should be answerable within 30 seconds.",
                },
                {
                    "role": "user",
                    "content": f"Given the attached resume, generate 3 technical interview and 3 non-technical questions based on the candidate's suitability for the position. Return the questions strictly as JSON object according to this schema without any extra text like an API would: {schema}",
                },
                {"role": "user", "content": f"Job Description: {job_description}"},
                {"role": "user", "content": f"Resume: {resume_text}"},
            ],
        )

        return completion.choices[0].message.content

    @extract_json
    async def evaluate_interview_answers(self, questions_and_answers):
        schema = self.schemas["interview_analysis"]
        completion = await self.client.chat.completions.create(
            model="tvk",
            messages=[
                {
                    "role": "system",
                    "content": "You are a helpful assistant who can evaluate interview answers based on a set of interview questions.",
                },
                {
                    "role": "user",
                    "content": f"Given the attached resume, evaluate the candidate's answers to the interview questions. Return the evaluation strictly as JSON object according to this schema without any extra text like an API would: {schema}",
                },
                {
                    "role": "user",
                    "content": f"Questions and Answers: {questions_and_answers}",
                },
            ],
        )

        return completion.choices[0].message.content

    @extract_json
    async def evaluate_resume(self, resume_text, job_description):
        schema = self.schemas["analysis"]
        completion = await self.client.chat.completions.create(
            model="tvk",
            messages=[
                {
                    "role": "system",
                    "content": "You are a helpful assistant who can analyze resumes and job descriptions to help identify the best candidates for a job.",
                },
                {
                    "role": "user",
                    "content": f"Given the attached resume, extract relevant information and assess the candidate's suitability for the position. Highlight relevant skills, experience, and qualifications. Provide an overall rating on a scale of 0 to 1. Return the data strictly as JSON object according to this schema without any extra text like an API would: {schema}",
                },
                {"role": "user", "content": f"Job Description: {job_description}"},
                {"role": "user", "content": f"Resume: {resume_text}"},
            ],
        )

        return completion.choices[0].message.content

    @extract_json
    async def evaluate_jd(self, resume_text, job_description):
        schema = self.schemas["jd_analysis"]
        completion = await self.client.chat.completions.create(
            model="tvk",
            messages=[
                {
                    "role": "system",
                    "content": "You are a helpful assistant who can analyze resumes and job descriptions to help identify the best jobs for a candidate.",
                },
                {
                    "role": "user",
                    "content": f"Given the attached job description, extract relevant information and assess the job's suitability for the candidate. Highlight relevant skills, experience, and qualifications. Provide an overall rating on a scale of 0 to 1. Return the data strictly as JSON object according to this schema without any extra text like an API would: {schema}",
                },
                {"role": "user", "content": f"Resume: {resume_text}"},
                {"role": "user", "content": f"Job Description: {job_description}"},
            ],
        )

        return completion.choices[0].message.content
