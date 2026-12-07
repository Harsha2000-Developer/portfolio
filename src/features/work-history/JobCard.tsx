import { Card } from '@/components/ui';
import type { Job } from '@/types/content';

export function JobCard({ job }: { job: Job }) {
  return (
    <Card className="flex h-full min-h-52 flex-col p-5 transition motion-safe:hover:-translate-y-1 md:p-6">
      <p className="mb-5 font-mono text-[12px] font-medium tracking-wide text-accent uppercase">
        {job.start} — {job.end}
      </p>
      <div className="mt-auto">
        <h3 className="text-xl font-extrabold tracking-tight">{job.company}</h3>
        <p className="mt-1.5 text-[15px] font-semibold text-fg/90">{job.role}</p>
        {job.summary && <p className="mt-3 text-[14px] leading-relaxed text-muted">{job.summary}</p>}
      </div>
      <p className="mt-5 border-t border-line pt-4 text-[13px] text-muted">
        {job.location}
        {job.domain && (
          <>
            <span aria-hidden="true"> · </span>
            <span>{job.domain}</span>
          </>
        )}
      </p>
    </Card>
  );
}
