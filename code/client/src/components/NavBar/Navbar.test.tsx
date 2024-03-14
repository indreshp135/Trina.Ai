import { describe, expect, it } from 'vitest';
import { render, screen } from '../../../test-utils';
import { NavbarMenu } from '.';
// import { useAuth } from '../../hooks/useAuth';
import { navLinks } from '../../routes/routes';

// const mockAuth = useAuth();

describe('NavbarMenu', () => {
  it('renders default structure', () => {
    render(<NavbarMenu opened={false} toggle={() => {}} />);

    expect(screen.getByRole('navigation')).toBeInTheDocument();
    expect(screen.getAllByRole('link').length).toBe(navLinks.length);
    expect(screen.queryByRole('button', { name: /logout/i })).toBeInTheDocument();
  });
});
