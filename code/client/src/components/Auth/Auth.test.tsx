import { describe, expect, it } from 'vitest';
import { render, screen, userEvent } from '../../../test-utils';

import { Auth } from '.';
// Adjust imports for mocked modules

describe('Auth', () => {
  it('renders login form by default', () => {
    render(<Auth />);

    expect(screen.getByRole('heading', { name: /login/i })).toBeInTheDocument();
    expect(screen.getByPlaceholderText('hello@wellsfargo.com')).toBeInTheDocument();
    expect(screen.getByTestId('password-input')).toBeInTheDocument();
    expect(screen.queryByTestId('name-input')).not.toBeInTheDocument(); // Not rendered for login
    expect(screen.getByText("Don't have an account? Register")).toBeInTheDocument();
  });

  it('toggles between login and register forms', async () => {
    render(<Auth />);

    await userEvent.click(screen.getByText("Don't have an account? Register"));

    expect(screen.getByRole('heading', { name: /register/i })).toBeInTheDocument();
    expect(screen.getByTestId('name-input')).toBeInTheDocument(); // Rendered for registration
    expect(screen.getByText('Already have an account? Login')).toBeInTheDocument();
  });
});
