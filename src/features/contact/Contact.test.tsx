import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Contact } from './Contact';

describe('Contact', () => {
  it('shows contact channels without a message form', () => {
    render(<Contact />);

    expect(screen.getByRole('link', { name: /harsha\.g\.techdeveloper@gmail\.com/i })).toHaveAttribute(
      'href',
      'mailto:harsha.g.techdeveloper@gmail.com',
    );
    expect(screen.getByRole('link', { name: /linkedin\.com\/in\/harsha-us/i })).toBeInTheDocument();
    expect(screen.queryByRole('form')).not.toBeInTheDocument();
  });
});
