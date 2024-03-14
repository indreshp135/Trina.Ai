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
