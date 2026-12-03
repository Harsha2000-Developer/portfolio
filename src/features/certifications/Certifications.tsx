import { Section } from '@/components/ui';
import { certifications } from '@/data';
import { linkProps } from '@/lib/links';

export function Certifications() {
  return (
    <Section
      id="certifications"
      index={4}
      eyebrow="Certifications"
      title="Verified credentials"
      lead="Each badge links to its official verification page."
    >
      <ul className="divide-y divide-line">
        {certifications.map((c) => (
          <li key={c.name} className="group relative flex gap-5 py-7 first:pt-0 last:pb-0">
            <div
              aria-hidden="true"
              className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-lg bg-[#0d111d] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]"
            >
              <span className="flex h-9 items-end text-[25px] font-extrabold leading-none">
                <span>H</span>
                <span className="mb-[1px] h-7 w-3 bg-[#19c37d]" />
              </span>
            </div>

            <div className="min-w-0 flex-1 pr-10">
              <h3 className="mb-1 text-[20px] font-bold leading-tight">{c.name}</h3>
              <p className="text-[16px] font-medium text-fg/85">{c.issuer}</p>
              <p className="mt-1 text-[15px] text-muted">Issued {c.issued}</p>
              {c.credentialId && (
                <p className="mt-1 text-[15px] text-muted">Credential ID {c.credentialId}</p>
              )}
              {c.verifyUrl && (
                <a
                  {...linkProps(c.verifyUrl)}
                  aria-label={`Show credential ${c.name}`}
                  className="mt-4 inline-flex items-center gap-2 rounded-full border border-fg/80 px-4 py-2 text-[15.5px] font-semibold text-fg transition hover:border-accent hover:text-accent"
                >
                  Show credential
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-none stroke-current stroke-[1.8]">
                    <path d="M14 5h5v5M19 5l-8 8" />
                    <path d="M17 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h5" />
                  </svg>
                </a>
              )}
              {c.skills && c.skills.length > 0 && (
                <p className="mt-4 text-[15.5px]">
                  <span className="font-bold text-fg">Skills:</span>{' '}
                  <span className="text-fg/85">{c.skills.join(', ')}</span>
                </p>
              )}
            </div>

            {c.verifyUrl && (
              <a
                {...linkProps(c.verifyUrl)}
                aria-label={`Edit credential ${c.name}`}
                className="absolute top-7 right-0 grid size-10 place-items-center text-fg transition hover:text-accent"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-[1.8]">
                  <path d="M12 20h9" />
                  <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" />
                </svg>
              </a>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
