'use client';

import React, { createContext, useContext, useMemo, ReactNode } from 'react';
import PropTypes from 'prop-types';
import { notifications } from '@mantine/notifications';

interface LoadingContextProps {
  children: ReactNode;
}

interface LoadingContextValue {
  isLoading: boolean;
  request: (func: () => Promise<any>) => Promise<any>;
}

export const LoadingContext = createContext<LoadingContextValue | null>(null);

export function LoadingProvider({ children }: LoadingContextProps): JSX.Element {
  const [isLoading, setIsLoading] = React.useState(false);

  const request = async (func: () => Promise<any>) => {
    setIsLoading(true);
    try {
      const response = await func();
      setIsLoading(false);
      return response;
    } catch (error: any) {
      setIsLoading(false);
      notifications.show({
        color: 'red',
        title: 'Error',
        message:
          error.response && error.response.data && error.response.data.message
            ? error.response.data.message
            : error.message,
      });
      return error;
    }
  };

  const value: LoadingContextValue = useMemo(
    () => ({
      isLoading,
      request,
    }),
    [isLoading]
  );

  return <LoadingContext.Provider value={value}>{children}</LoadingContext.Provider>;
}

LoadingProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export const useLoading = () => {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error('useLoading must be used within a LoadingProvider');
  }
  return context;
};
