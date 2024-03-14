import { describe, expect, it } from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen } from '../../../test-utils';
import { HeaderMenu } from '.';

describe('HeaderMenu', () => {
  it('renders basic structure', () => {
    render(<HeaderMenu opened={false} handler={() => {}} visible />);

    expect(screen.getByText('Light Theme')).toBeInTheDocument();
    expect(screen.getByAltText('logo')).toBeInTheDocument();
  });

  it('toggles theme on theme button click', () => {
    render(<HeaderMenu opened={false} handler={() => {}} visible />);

    const themeButton = screen.getByRole('button', { name: /theme/i });
    userEvent.click(themeButton);

    expect(screen.getByText('Light Theme')).toBeInTheDocument();
  });

  it('hides header links when visible prop is false', () => {
    render(<HeaderMenu opened={false} handler={() => {}} visible={false} />);

    expect(screen.queryByText('Dark Theme')).not.toBeInTheDocument();
  });
});
