import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import { LoadingOverlay } from '@mantine/core';
import { publicRoutes, privateRoutes } from './routes';
import { Page404 } from '../components/Page404';
import { AuthProvider, useAuth } from '../hooks/useAuth';
import { useLoading } from '../hooks/useLoading';

function ProtectedRoute({
  isAuthenticated,
  children,
}: {
  isAuthenticated: boolean;
  children: React.ReactNode;
}) {
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return children;
}

ProtectedRoute.propTypes = {
  isAuthenticated: PropTypes.bool.isRequired,
  children: PropTypes.node.isRequired,
};

function Switches() {
  const { user } = useAuth();
  return (
    <Routes>
      <Route path="*" element={<Page404 />} />
      {publicRoutes.map((route) => (
        <Route element={route.component} path={route.url} key={route.url} />
      ))}
      {user &&
        privateRoutes
          .filter((item) => item.user === user.role)
          .map((route) => (
            // {user &&
            // privateRoutes.map((route: { url: string; component: React.ReactNode }) => (
            <Route
              path={route.url}
              key={route.url}
              element={<ProtectedRoute isAuthenticated={!!user}>{route.component}</ProtectedRoute>}
            />
          ))}
    </Routes>
  );
}

export function Routers() {
  const { isLoading } = useLoading();
  return (
    <Router>
      <AuthProvider>
        <LoadingOverlay
          visible={isLoading}
          loaderProps={{
            type: 'bars',
          }}
          style={{ position: 'fixed' }}
        />
        <Switches />
      </AuthProvider>
    </Router>
  );
}
