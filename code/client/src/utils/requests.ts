import axios from 'axios';

import {
  LOGIN_URL,
  LOGOUT_URL,
  USER_URL,
  REGISTER_URL,
  JOBS_URL,
  QUESTION_URL,
  UPLOAD_RESUME_URL,
  JA_URL,
  JA_LIST_URL,
  ANSWER_VIDEO_URL,
} from './urls';

// requestConfig
const requestConfig = () => ({
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Token ${localStorage.getItem('token')}`,
  },
});

// auth requests
export const loginRequest = ({ email, password }: LoginRequestDataType) =>
  axios.post(
    LOGIN_URL,
    {
      email,
      password,
    },
    requestConfig()
  );

export const logoutRequest = () => axios.post(LOGOUT_URL, {}, requestConfig());

export const userRequest = () => axios.get(USER_URL, requestConfig());

export const registerRequest = ({ name, password, role, email }: RegisterRequestDataType) =>
  axios.post(
    REGISTER_URL,
    {
      name,
      password,
      role,
      email,
    },
    requestConfig()
  );

// job requests
export const createJobRequest = (data: CreateJobRequestDataType) =>
  axios.post(JOBS_URL, data, requestConfig());

export const getAllOpenJobsRequest = () => axios.get(`${JOBS_URL}open/`, requestConfig());

export const getAllClosedJobsRequest = () => axios.get(`${JOBS_URL}closed/`, requestConfig());

export const getAllInterviewedJobsRequest = () =>
  axios.get(`${JOBS_URL}interviewed/`, requestConfig());

export const getJobRequest = (id: string) => axios.get(`${JOBS_URL}${id}/`, requestConfig());

export const updateJobRequest = (id: string, data: CreateJobRequestDataType) =>
  axios.patch(`${JOBS_URL}${id}/update/`, data, requestConfig());

export const deleteJobRequest = (id: number) =>
  axios.delete(`${JOBS_URL}${id}/delete/`, requestConfig());

// GET questions

export const getQuestionsRequest = (id: string) =>
  axios.get(`${QUESTION_URL}${id}/`, requestConfig());

export const getAnswersRequest = (id: string) =>
  axios.get(`${ANSWER_VIDEO_URL}${id}`, requestConfig());

// POST resume
export const uploadResumeRequest = (data: FormData) =>
  axios.post(UPLOAD_RESUME_URL, data, {
    withCredentials: true,
    headers: {
      Authorization: `Token ${localStorage.getItem('token')}`,
      'Content-Type': 'multipart/form-data',
    },
  });

// get candidates data
export const getCandidatesRequest = (id: string) =>
  axios.get(`${JA_LIST_URL}${id}/`, requestConfig());

// get candidate data
export const getCandidateRequest = (id: string) => axios.get(`${JA_URL}${id}/`, requestConfig());

export const getJAOfCandidateRequest = () => axios.get(`${JA_URL}candidate/`, requestConfig());
