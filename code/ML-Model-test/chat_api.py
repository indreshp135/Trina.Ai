from openai import OpenAI


class ChatAPI:
    def __init__(self, api_key) -> None:
        self.client = OpenAI(api_key=api_key)

    def job_desciption_slider(self, job_description, schema):
        completion = self.client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {
                    "role": "system",
                    "content": "You are a helpful assistant who can take a job description and give list of requirements in the description which can be given an importance value from 1 to 3 by the user. Just return the list of requirements comma separated.",
                },
                {
                    "role": "user",
                    "content": "Given the attached resume, assess the candidate's suitability for the position. Highlight relevant skills, experience, and qualifications. Provide an overall rating on a scale of 1-10.",
                },
                {"role": "user", "content": f"Job Description: {job_description}"},
            ],
        )
        return completion.choices[0].message.content

    def extract_and_analyse_resume(self, job_description, resume_text, schema):
        completion = self.client.chat.completions.create(
            model="gpt-4-turbo-preview",
            messages=[
                {
                    "role": "system",
                    "content": "You are a helpful assistant who can analyze resumes and job descriptions to help identify the best candidates for a job.",
                },
                {
                    "role": "user",
                    "content": f"Given the attached resume, extract relevant information and assess the candidate's suitability for the position. Highlight relevant skills, experience, and qualifications. Provide an overall rating on a scale of 1-10. Return the data strictly as JSON object according to this schema: {schema}",
                },
                {"role": "user", "content": f"Job Description: {job_description}"},
                {"role": "user", "content": f"Resume: {resume_text}"},
            ],
        )

        return completion.choices[0].message.content


if __name__ == "__main__":
    from dotenv import dotenv_values
    import random
    import os

    config = dotenv_values(".env")
    API_KEY = config["OPEN_AI_KEY"]

    # choose random file from sample_resumes folder
    resume_file = random.choice(os.listdir("sample_resumes"))
    job_description_file = random.choice(os.listdir("sample_job_descriptions"))

    with open(f"sample_resumes/{resume_file}", "r") as file:
        resume_text = file.read()

    with open(f"sample_job_descriptions/{job_description_file}", "r") as file:
        job_description = file.read()

    with open("schema/resume_with_analysis_schema.json", "r") as file:
        resume_analysis_schema = file.read()

    chat_api = ChatAPI(API_KEY)
    resume_analysis = chat_api.extract_and_analyse_resume(
        job_description, resume_text, resume_analysis_schema
    )
    print(resume_analysis)
    with open("output/resume_analysis.txt", "w") as file:
        file.write(resume_analysis)
