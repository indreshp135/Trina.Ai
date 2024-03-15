interface LoginRequestDataType {
  password: string;
  email: string;
}

interface LoginResponseDataType {
  username: string;
  token: string;
}

interface UserDataType {
  name: string;
  email: string;
  role: string;
}

interface RegisterRequestDataType {
  name: string;
  password: string;
  role: string;
  email: string;
}

interface CreateJobRequestDataType {
  title: string;
  description: string;
  location: string[];
  lob: string;
  closing_date: string;
}

interface JobDataType {
  job_id: number;
  title: string;
  job_code: string;
  location: string[];
  lob: string;
  created_at: string;
  description: string;
  closing_date: string;
}

interface QuestionDataType {
  url: string;
  id: string;
  vtt: string;
}

interface AnswerDataType {
  url: string;
  id: string;
  answer_text: string;
  question_text: string;
}
