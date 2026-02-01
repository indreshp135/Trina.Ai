import google.generativeai as genai
import os
import json
import asyncio


def get_schema_dicts():
    """Load schema JSON files as dicts for response_schema."""
    schema_list = ["analysis", "jd_analysis"]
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
    """Convert OpenAI-style messages to a single prompt string."""
    parts = []
    for msg in messages:
        role = msg.get("role", "user")
        content = msg.get("content", "")
        if role == "system":
            parts.append(f"System: {content}")
        else:
            parts.append(f"{content}")
    return "\n\n".join(parts)


def _call_gemini_sync(api_key, model_name, messages, schema_dict):
    """Sync call to Gemini with structured output (used from async via asyncio.to_thread)."""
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


ANALYSIS_REQUIRED_KEYS = [
    "relevantSkillsAndExperience",
    "areasForConsideration",
    "overallSummary",
    "rating",
    "confidence",
    "technicalKnowledgeRating",
]


def _parse_and_validate(raw):
    """Parse JSON and validate required keys; return dict or None."""
    try:
        obj = json.loads(raw) if isinstance(raw, str) else raw
        if obj and all(k in obj for k in ANALYSIS_REQUIRED_KEYS):
            return obj
    except Exception:
        pass
    return None


class ChatAPI:
    def __init__(self, api_key, endpoint=None) -> None:
        self.api_key = api_key
        self.model_name = os.environ.get(
            "GEMINI_MODEL", "gemini-2.5-flash-lite"
        )
        self.schema_dicts = get_schema_dicts()

    async def evaluate_resume(self, resume_text, job_description):
        schema_dict = self.schema_dicts["analysis"]
        messages = [
            {
                "role": "system",
                "content": "You are a helpful assistant who can analyze resumes and job descriptions to help identify the best candidates for a job.",
            },
            {"role": "user", "content": f"Job Description: {job_description}"},
            {"role": "user", "content": f"Resume: {resume_text}"},
            {
                "role": "user",
                "content": "Given the attached resume, extract relevant information and assess the candidate's suitability for the position. Highlight relevant skills, experience, and qualifications. Provide an overall rating on a scale of 0 to 1. Respond with JSON matching the required schema only.",
            },
        ]
        for _ in range(4):
            try:
                raw = await asyncio.to_thread(
                    _call_gemini_sync,
                    self.api_key,
                    self.model_name,
                    messages,
                    schema_dict,
                )
                result = _parse_and_validate(raw)
                if result is not None:
                    return result
            except Exception:
                continue
        return None

    async def evaluate_jd(self, resume_text, job_description):
        schema_dict = self.schema_dicts["jd_analysis"]
        messages = [
            {
                "role": "system",
                "content": "You are a helpful assistant who can analyze resumes and job descriptions to help identify the best jobs for a candidate.",
            },
            {"role": "user", "content": f"Resume: {resume_text}"},
            {"role": "user", "content": f"Job Description: {job_description}"},
            {
                "role": "user",
                "content": "Given the attached job description, extract relevant information and assess the job's suitability for the candidate. Highlight relevant skills, experience, and qualifications. Provide an overall rating on a scale of 0 to 1. Respond with JSON matching the required schema only.",
            },
        ]
        for _ in range(4):
            try:
                raw = await asyncio.to_thread(
                    _call_gemini_sync,
                    self.api_key,
                    self.model_name,
                    messages,
                    schema_dict,
                )
                result = _parse_and_validate(raw)
                if result is not None:
                    return result
            except Exception:
                continue
        return None
