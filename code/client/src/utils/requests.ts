import axios from 'axios';

import { LOGIN_URL, LOGOUT_URL, USER_URL, REGISTER_URL } from './urls';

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
