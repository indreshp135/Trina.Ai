import { describe, expect, it } from 'vitest';
import { render, screen } from '../../../test-utils';
import { NavbarMenu } from '.';

// const mockAuth = useAuth();

describe('NavbarMenu', () => {
  it('renders default structure', () => {
    render(<NavbarMenu opened={false} toggle={() => {}} />);

    expect(screen.queryByRole('button', { name: /logout/i })).toBeInTheDocument();
  });
});
