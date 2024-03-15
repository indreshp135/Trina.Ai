import { createContext, useContext, useMemo, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import { notifications } from '@mantine/notifications';
import { loginRequest, logoutRequest, userRequest } from '../utils/requests';
import { useLocalStorage } from './useLocalStorage';
import { useLoading } from './useLoading';
import { navLinks } from '../routes/navLinks';

interface AuthProviderProps {
  children: ReactNode;
}

interface AuthContextValue {
  user: UserDataType | null;
  login: (data: LoginRequestDataType) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useLocalStorage<UserDataType | null>('user', null);
  const route = useNavigate();
  const { request } = useLoading();

  const login = async (data: LoginRequestDataType) => {
    const response = await request(() => loginRequest(data));
    if (response.status === 200) {
      const { token } = response.data;
      localStorage.setItem('token', token);
      const res = await request(userRequest);
      setUser(res.data);
      notifications.show({
        message: 'Login successful',
      });
      route(navLinks.filter((link) => link.user === user.role)[0].link);
    }
  };

  const logout = async () => {
    const response = await request(logoutRequest);
    if (response.status === 200) {
      route('/');
      notifications.show({
        message: 'Logout successful',
      });
      setUser(null);
      localStorage.removeItem('token');
    }
  };

  const value = useMemo(
    () => ({
      user,
      login,
      logout,
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export const useAuth = (): AuthContextValue => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
