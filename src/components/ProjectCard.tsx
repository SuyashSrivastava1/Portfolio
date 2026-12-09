import { ArrowUpRight, Github } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex flex-col justify-between border border-hairline bg-surface p-6 transition-colors hover:border-strong">
      <div>
        {project.thumbnailUrl ? (
          <div className="mb-5 aspect-16/9 overflow-hidden border border-hairline bg-subtle">
            <img
              src={project.thumbnailUrl}
              alt={`${project.title} preview`}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div className="mb-5 flex aspect-16/9 items-center justify-between border border-hairline bg-subtle px-5 py-4">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                {project.category}
              </span>
              <p className="mt-1 font-serif text-lg font-medium text-ink">
                {project.title}
              </p>
            </div>
            <span className="font-mono text-xs text-muted">{project.timeframe}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
          <span>{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{project.timeframe}</span>
        </div>

        <h3 className="mt-2 font-serif text-xl font-semibold text-ink">
          <Link
            to={`/projects/${project.slug}`}
            className="transition-colors group-hover:text-accent"
          >
            {project.title}
          </Link>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-secondary">
          {project.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techTags.slice(0, 5).map((tag) => (
            <span
              key={tag}
              className="border border-hairline bg-subtle px-2 py-0.5 font-mono text-[11px] text-secondary"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
        <Link
          to={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
        >
          <span>View case study</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>

        <div className="flex items-center gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs text-secondary transition-colors hover:text-ink"
              aria-label={`${project.title} GitHub repository`}
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          )}
          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs text-secondary transition-colors hover:text-ink"
              aria-label={`${project.title} live demo`}
            >
              <span>Live</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
