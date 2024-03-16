import { describe, expect, it } from 'vitest';
import { render, screen } from '../../../test-utils';

import Auth from '.';
// Adjust imports for mocked modules

describe('Auth', () => {
  it('renders login form by default', () => {
    render(<Auth />);

    expect(screen.getByRole('heading', { name: /login/i })).toBeInTheDocument();
    expect(screen.getByPlaceholderText('hello@gmail.com')).toBeInTheDocument();
    expect(screen.getByTestId('password-input')).toBeInTheDocument();
    expect(screen.queryByTestId('name-input')).not.toBeInTheDocument(); // Not rendered for login
    expect(screen.getByText("Don't have an account? Register")).toBeInTheDocument();
  });
});
