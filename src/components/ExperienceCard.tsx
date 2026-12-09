import type { ExperienceItem } from '../types';

interface ExperienceCardProps {
  experience: ExperienceItem;
}

export function ExperienceCard({ experience }: ExperienceCardProps) {
  const dateRange = experience.current
    ? `${experience.startDate} – Present`
    : `${experience.startDate}${experience.endDate ? ` – ${experience.endDate}` : ''}`;

  return (
    <article className="relative border-l border-hairline pl-6 pb-10 last:pb-0">
      <span
        aria-hidden="true"
        className="absolute top-1.5 -left-[5px] h-2.5 w-2.5 rounded-full border border-accent bg-canvas"
      />

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted">
        <span className="border border-hairline bg-subtle px-2 py-0.5 text-secondary">
          {experience.type}
        </span>
        <span>{dateRange}</span>
        {experience.statusNote && (
          <span className="text-accent">· {experience.statusNote}</span>
        )}
      </div>

      <h3 className="mt-2 font-serif text-xl font-semibold text-ink">
        {experience.role}
      </h3>
      <p className="mt-0.5 text-sm font-medium text-secondary">
        {experience.organization} · {experience.location}
      </p>

      {(experience.courseCode || experience.courseTitle || experience.term) && (
        <p className="mt-2 font-mono text-xs text-accent">
          {[experience.courseCode, experience.courseTitle, experience.term]
            .filter(Boolean)
            .join(' · ')}
        </p>
      )}

      <p className="mt-3 text-sm leading-relaxed text-secondary">
        {experience.summary}
      </p>

      {experience.responsibilities.length > 0 && (
        <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm text-secondary">
          {experience.responsibilities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}

      {experience.technologies && experience.technologies.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {experience.technologies.map((tech) => (
            <span
              key={tech}
              className="border border-hairline bg-subtle px-2 py-0.5 font-mono text-[11px] text-secondary"
            >
              {tech}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
