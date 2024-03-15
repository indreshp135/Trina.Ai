import { BACKEND_URL } from '../config';

// auth
export const LOGIN_URL = `${BACKEND_URL}/auth/login/`;
export const LOGOUT_URL = `${BACKEND_URL}/auth/logout/`;
export const USER_URL = `${BACKEND_URL}/auth/user/`;
export const REGISTER_URL = `${BACKEND_URL}/auth/register/`;

// jobs
export const JOBS_URL = `${BACKEND_URL}/job/`;

// answer
export const ANSWER_URL = `${BACKEND_URL}/answer/`;
export const ANSWER_VIDEO_URL = `${BACKEND_URL}/answer/video/`;

// question
export const QUESTION_URL = `${BACKEND_URL}/video/list/`;

export const UPLOAD_RESUME_URL = `${BACKEND_URL}/resume/upload/`;

// ja
export const JA_URL = `${BACKEND_URL}/ja/`;
export const JA_LIST_URL = `${BACKEND_URL}/job/ja/`;
