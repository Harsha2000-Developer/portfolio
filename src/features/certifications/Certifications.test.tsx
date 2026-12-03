import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { certifications } from '@/data';
import { Certifications } from './Certifications';

describe('Certifications', () => {
  it('shows each credential with its issuer, issue date, ID, and verification link', () => {
    render(<Certifications />);

    certifications.forEach((certification) => {
      const heading = screen.getByRole('heading', { name: certification.name });
      const card = heading.closest('li');
      expect(card).not.toBeNull();
      expect(within(card!).getByText(certification.issuer)).toBeInTheDocument();
      expect(within(card!).getByText(`Issued ${certification.issued}`)).toBeInTheDocument();
      expect(within(card!).getByText(`Credential ID ${certification.credentialId}`)).toBeInTheDocument();
      expect(within(card!).getByRole('link', { name: `Show credential ${certification.name}` })).toHaveAttribute(
        'href',
        certification.verifyUrl,
      );
    });
  });
});
