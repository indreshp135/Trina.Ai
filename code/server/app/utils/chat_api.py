from openai import AsyncAzureOpenAI as OpenAI
import re
import os
import json


# decorator to extract json from the response
def extract_json(func):

    def verify_schema(json_data):
        # verify that the json_data matches the schema
        try:
            required_keys = [
                "relevantSkillsAndExperience",
                "areasForConsideration",
                "overallSummary",
                "rating",
                "confidence",
                "technicalKnowledgeRating",
            ]
            json_data = json.loads(json_data)
            for key in required_keys:
                if key not in json_data:
                    print(f"Prompt Failure: Key {key} not found in the json data")
                    return False
            return True
        except:
            print(f"Prompt Failure: invalid json")
            return False

    async def wrapper(*args, **kwargs):
        is_schema_valid = False

        # try upto 4 times to get a valid schema
        for i in range(4):
            response = await func(*args, **kwargs)
            json_data = re.search(r"{.*}", response, re.DOTALL)
            if json_data:
                json_data = json_data.group()
                if verify_schema(json_data):
                    is_schema_valid = True
                    break

        if not is_schema_valid:
            return None

        json_data = json.loads(json_data)
        return json_data


        # old

        # response = await func(*args, **kwargs)
        # # append args and response to a file
        # # with open("openai_responses.txt", "a") as f:
        # #     f.write(f"Args: {args}\nResponse: {response}\n\n")

        # print(response)

        # json_data = re.search(r"{.*}", response, re.DOTALL)
        # if json_data:
        #     return json_data.group()
        # else:
        #     return "{}"

    return wrapper


# get all the schema from the schema folder
def get_all_schema():
    schema_list = [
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
    async def evaluate_resume(self, resume_text, job_description):
        schema = self.schemas["analysis"]
        completion = await self.client.chat.completions.create(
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
                    "content": f"""
                    Given the attached resume, extract relevant information and assess the candidate's suitability for the position.
                    Highlight relevant skills, experience, and qualifications. Provide an overall rating on a scale of 0 to 1.
                    Do not include any explanations, only provide a RFC8259 compliant JSON response following this schema (use the schema to generate the json object) without deviation:
                    {schema}
                    The Json Response:    
                    """,
                },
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
                {"role": "user", "content": f"Resume: {resume_text}"},
                {"role": "user", "content": f"Job Description: {job_description}"},
                {
                    "role": "user",
                    "content": f"""
                    Given the attached job description, extract relevant information and assess the job's suitability for the candidate.
                    Highlight relevant skills, experience, and qualifications. Provide an overall rating on a scale of 0 to 1.
                    Do not include any explanations, only provide a RFC8259 compliant JSON response following this schema (use the schema to generate the json object) without deviation:
                    {schema}
                    The Json Response:    
                    """,
                },
            ],
        )

        return completion.choices[0].message.content
