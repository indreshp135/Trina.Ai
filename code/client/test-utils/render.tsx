import { render as testingLibraryRender } from '@testing-library/react';
import { MantineProvider } from '@mantine/core';
import { BrowserRouter as Router } from 'react-router-dom';
import { theme } from '../src/utils/theme';
import { AuthProvider } from '../src/hooks/useAuth';
import { LoadingProvider } from '../src/hooks/useLoading';

export function render(ui: React.ReactNode) {
  return testingLibraryRender(<>{ui}</>, {
    wrapper: ({ children }: { children: React.ReactNode }) => (
      <MantineProvider theme={theme}>
        <LoadingProvider>
          <Router>
            <AuthProvider>{children}</AuthProvider>
          </Router>
        </LoadingProvider>
      </MantineProvider>
    ),
  });
}
