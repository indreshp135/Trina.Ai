import axios from 'axios';

import { LOGIN_URL, LOGOUT_URL, USER_URL } from './urls';

// requestConfig
const requestConfig = () => ({
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Token ${localStorage.getItem('token')}`,
  },
});

// auth requests
export const loginRequest = ({ name, password }: LoginRequestDataType) =>
  axios.post(
    LOGIN_URL,
    {
      name,
      password,
    },
    requestConfig()
  );

export const logoutRequest = () => axios.post(LOGOUT_URL, {}, requestConfig());

export const userRequest = () => axios.get(USER_URL, requestConfig());
