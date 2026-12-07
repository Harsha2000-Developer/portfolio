import { Section } from '@/components/ui';
import { workHistory } from '@/data';
import { JobCard } from './JobCard';

export function WorkHistory() {
  return (
    <Section
      id="experience"
      index={3}
      eyebrow="Work History"
      title="Systems I've built and run"
      lead="Production work in banking, healthcare and trade compliance, where data has to be right and downtime is expensive."
    >
      <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {workHistory.map((job) => (
          <li key={`${job.company}-${job.role}-${job.start}`} className="h-full">
            <JobCard job={job} />
          </li>
        ))}
      </ol>
    </Section>
  );
}
