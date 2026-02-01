import google.generativeai as genai
import re
import os
import json


def get_schema_dicts():
    """Load schema JSON files as dicts for response_schema."""
    schema_list = [
        "resume_and_analysis",
        "interview_questions",
        "interview_analysis",
        "analysis",
        "jd_analysis",
    ]
    schemas = {}
    base = os.path.dirname(__file__)
    for name in schema_list:
        with open(f"{base}/schema/{name}.json", "r") as f:
            schemas[name] = json.load(f)
    return schemas


# Keys the Gemini SDK Schema proto accepts; others (e.g. minimum, maximum) are stripped.
_SCHEMA_ALLOWED_KEYS = frozenset(
    {"type", "format", "description", "properties", "items", "required", "enum"}
)


def _normalize_schema_for_sdk(schema):
    """Recursively normalize JSON Schema so the SDK accepts it.
    - type must be a single string (not e.g. ["string", "null"]).
    - Strips fields the Schema proto doesn't support (e.g. minimum, maximum).
    """
    if not isinstance(schema, dict):
        return schema
    out = {}
    for key, value in schema.items():
        if key not in _SCHEMA_ALLOWED_KEYS:
            continue
        if key == "type" and isinstance(value, list):
            out[key] = next((t for t in value if t != "null"), value[0])
        elif key == "properties" and isinstance(value, dict):
            out[key] = {k: _normalize_schema_for_sdk(v) for k, v in value.items()}
        elif key == "items" and isinstance(value, dict):
            out[key] = _normalize_schema_for_sdk(value)
        elif key == "required" and isinstance(value, list):
            out[key] = value
        else:
            out[key] = value
    return out


def _build_prompt(messages):
    """Convert OpenAI-style messages to a single prompt string for Gemini."""
    parts = []
    for msg in messages:
        role = msg.get("role", "user")
        content = msg.get("content", "")
        if role == "system":
            parts.append(f"System: {content}")
        else:
            parts.append(f"{content}")
    return "\n\n".join(parts)


def _call_gemini(api_key, model_name, messages, schema_dict):
    """Sync call to Gemini with structured output."""
    genai.configure(api_key=api_key)
    model = genai.GenerativeModel(model_name)
    prompt = _build_prompt(messages)
    normalized_schema = _normalize_schema_for_sdk(schema_dict)
    generation_config = {
        "response_mime_type": "application/json",
        "response_schema": normalized_schema,
    }
    response = model.generate_content(
        prompt,
        generation_config=generation_config,
    )
    if response.text:
        return response.text
    raise ValueError("Empty or blocked response from Gemini")


def _parse_json_response(response_text):
    """Extract JSON from response (for backward compatibility with callers)."""
    if not response_text:
        return "{}"
    match = re.search(r"{.*}", response_text, re.DOTALL)
    return match.group() if match else "{}"


class ChatAPI:
    def __init__(self, api_key, endpoint=None) -> None:
        self.api_key = api_key
        self.model_name = os.environ.get(
            "GEMINI_MODEL", "gemini-2.5-flash-lite"
        )
        self.schema_dicts = get_schema_dicts()

    def extract_and_analyse_resume(self, job_description, resume_text):
        schema_dict = self.schema_dicts["resume_and_analysis"]
        messages = [
            {
                "role": "system",
                "content": "You are a helpful assistant who can analyze resumes and job descriptions to help identify the best candidates for a job.",
            },
            {"role": "user", "content": f"Job Description: {job_description}"},
            {"role": "user", "content": f"Resume: {resume_text}"},
            {
                "role": "user",
                "content": "Given the attached resume, extract relevant information and assess the candidate's suitability for the position. Highlight relevant skills, experience, and qualifications. Provide an overall rating on a scale of 1-10. Respond with JSON matching the required schema only.",
            },
        ]
        response = _call_gemini(
            self.api_key, self.model_name, messages, schema_dict
        )
        return _parse_json_response(response)

    def generate_interview_questions(self, job_description, resume_text):
        schema_dict = self.schema_dicts["interview_questions"]
        messages = [
            {
                "role": "system",
                "content": "You are a helpful assistant who can generate interview questions for a remote video interview based on a job description and a resume. The questions should be easy given the experience mentioned in their resume, and they should be answerable within 30 seconds.",
            },
            {"role": "user", "content": f"Job Description: {job_description}"},
            {"role": "user", "content": f"Resume: {resume_text}"},
            {
                "role": "user",
                "content": "Given the attached resume, generate 3 technical interview and 3 non-technical questions based on the candidate's suitability for the position. Respond with JSON matching the required schema only.",
            },
        ]
        response = _call_gemini(
            self.api_key, self.model_name, messages, schema_dict
        )
        return _parse_json_response(response)

    def evaluate_interview_answers(self, questions_and_answers):
        schema_dict = self.schema_dicts["interview_analysis"]
        messages = [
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
                "content": "Given the questions and answers to the interview, evaluate the candidate's answers to the interview questions. Respond with JSON matching the required schema only.",
            },
        ]
        response = _call_gemini(
            self.api_key, self.model_name, messages, schema_dict
        )
        return _parse_json_response(response)
