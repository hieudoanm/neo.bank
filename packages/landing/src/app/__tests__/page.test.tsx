import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Home from '../page';

describe('Home', () => {
  it('renders the hero, features, security, steps and install sections', () => {
    render(<Home />);
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Instant transfers, no waiting/,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: 'Everything you need to move money',
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: 'Security is architectural, not bolted on',
      })
    ).toBeInTheDocument();
    expect(screen.getByText('Register')).toBeInTheDocument();
    expect(screen.getByText('Run it locally')).toBeInTheDocument();
    expect(screen.getByText('saga')).toBeInTheDocument();
  });
});
