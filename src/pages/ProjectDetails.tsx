import { ArrowLeft, ArrowUpRight, BookOpen, FileText, Github } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { pages } from '../data/pages';
import { projects } from '../data/projects';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import NotFound from './NotFound';

export default function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((p) => p.slug === slug && p.visible);

  useDocumentMeta({
    title: project ? project.title : pages.projectDetails.notFoundMeta.title,
    description: project
      ? project.summary
      : pages.projectDetails.notFoundMeta.description,
    path: slug ? `/projects/${slug}` : '/projects',
  });

  if (!project) {
    return <NotFound />;
  }

  const { caseStudy } = project;
  const titles = pages.projectDetails.sectionTitles;

  const sections = [
    { title: titles.overview, content: caseStudy.overview },
    { title: titles.problemStatement, content: caseStudy.problemStatement },
    { title: titles.motivation, content: caseStudy.motivation },
    { title: titles.solution, content: caseStudy.solution },
  ];

  return (
    <PageTransition>
      <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-secondary transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{pages.projectDetails.backLabel}</span>
        </Link>

        <header className="mt-6 border-b border-hairline pb-8">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
            <span className="border border-hairline bg-subtle px-2 py-0.5 text-secondary">
              {project.category}
            </span>
            <span>{project.timeframe}</span>
          </div>

          <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {project.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-secondary sm:text-lg">
            {project.summary}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {caseStudy.links.github && (
              <a
                href={caseStudy.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-hairline bg-surface px-4 py-2 font-mono text-xs text-ink transition-colors hover:border-strong"
              >
                <Github className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>GitHub Repository</span>
              </a>
            )}
            {caseStudy.links.liveDemo && (
              <a
                href={caseStudy.links.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-accent bg-accent px-4 py-2 font-mono text-xs text-white transition-colors hover:bg-accent-hover"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </header>

        <div className="divide-y divide-hairline">
          {sections.map((sec) => (
            <section key={sec.title} className="py-8">
              <h2 className="font-serif text-xl font-semibold text-ink">
                {sec.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-secondary">
                {sec.content}
              </p>
            </section>
          ))}

          {/* 5. Architecture */}
          <section className="py-8">
            <h2 className="font-serif text-xl font-semibold text-ink">
              {titles.architecture}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-secondary">
              {caseStudy.architecture}
            </p>
            {caseStudy.architectureDiagram && (
              <div className="mt-5 border border-hairline bg-surface p-3">
                <img
                  src={caseStudy.architectureDiagram}
                  alt={`${project.title} architecture diagram`}
                  loading="lazy"
                  className="w-full object-contain"
                />
              </div>
            )}
          </section>

          {/* 6. Technology Stack */}
          <section className="py-8">
            <h2 className="font-serif text-xl font-semibold text-ink">
              {titles.technologyStack}
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {caseStudy.technologyStack.map((tech) => (
                <span
                  key={tech}
                  className="border border-hairline bg-subtle px-2.5 py-1 font-mono text-xs text-secondary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* 7. Individual Contribution */}
          <section className="py-8">
            <h2 className="font-serif text-xl font-semibold text-ink">
              {titles.individualContribution}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-secondary">
              {caseStudy.individualContribution}
            </p>
          </section>

          {/* 8. Implementation */}
          <section className="py-8">
            <h2 className="font-serif text-xl font-semibold text-ink">
              {titles.implementation}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-secondary">
              {caseStudy.implementation}
            </p>
          </section>

          {/* 9. Results and Limitations */}
          <section className="py-8">
            <h2 className="font-serif text-xl font-semibold text-ink">
              {titles.resultsAndLimitations}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-secondary">
              {caseStudy.resultsAndLimitations}
            </p>
          </section>

          {/* 10. Links */}
          <section className="py-8">
            <h2 className="font-serif text-xl font-semibold text-ink">
              {titles.links}
            </h2>
            <div className="mt-4 flex flex-wrap gap-4">
              {caseStudy.links.github && (
                <a
                  href={caseStudy.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:text-accent-hover"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              )}
              {caseStudy.links.liveDemo && (
                <a
                  href={caseStudy.links.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:text-accent-hover"
                >
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              )}
              {caseStudy.links.documentation && (
                <a
                  href={caseStudy.links.documentation}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:text-accent-hover"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Documentation</span>
                </a>
              )}
              {caseStudy.links.relatedResearch && (
                <Link
                  to={caseStudy.links.relatedResearch}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:text-accent-hover"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Related Research</span>
                </Link>
              )}
            </div>
          </section>
        </div>
      </article>
    </PageTransition>
  );
}
