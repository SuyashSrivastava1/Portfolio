import { PageTransition } from '../components/PageTransition';
import { PublicationCard } from '../components/PublicationCard';
import { SectionHeading } from '../components/SectionHeading';
import { pages } from '../data/pages';
import {
  futureResearchDirection,
  publications,
  researchExperiences,
  researchInterests,
} from '../data/research';
import { getVisibleItems } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function Research() {
  useDocumentMeta({
    title: pages.research.meta.title,
    description: pages.research.meta.description,
    path: '/research',
  });

  const visibleInterests = getVisibleItems(researchInterests);
  const visiblePublications = getVisibleItems(publications);
  const visibleExperiences = getVisibleItems(researchExperiences);

  return (
    <PageTransition>
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        {/* 1. Introduction */}
        <header className="max-w-3xl border-b border-hairline pb-10">
          <p className="font-mono text-xs uppercase tracking-wider text-muted">
            {pages.research.header.eyebrow}
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {pages.research.header.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-secondary sm:text-lg">
            {pages.research.header.description}
          </p>
        </header>

        {/* 2. Research Interests */}
        <section className="border-b border-hairline py-12">
          <SectionHeading
            eyebrow={pages.research.interestsSection.eyebrow}
            title={pages.research.interestsSection.title}
            description={pages.research.interestsSection.description}
          />

          <div className="grid gap-6 md:grid-cols-2">
            {visibleInterests.map((interest) => (
              <article
                key={interest.id}
                className="border border-hairline bg-surface p-6"
              >
                <h3 className="font-serif text-xl font-semibold text-ink">
                  {interest.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary">
                  {interest.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {interest.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-hairline bg-subtle px-2 py-0.5 font-mono text-[11px] text-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 3. Publications & Manuscripts */}
        <section className="border-b border-hairline py-12">
          <SectionHeading
            eyebrow={pages.research.publicationsSection.eyebrow}
            title={pages.research.publicationsSection.title}
          />

          {visiblePublications.length > 0 ? (
            <div className="space-y-6">
              {visiblePublications.map((pub) => (
                <PublicationCard key={pub.id} publication={pub} />
              ))}
            </div>
          ) : (
            <div className="border border-hairline bg-surface p-6">
              <p className="text-sm leading-relaxed text-secondary">
                {pages.research.publicationsSection.emptyNote}
              </p>
            </div>
          )}
        </section>

        {/* 4. Research Experience (only rendered if visible items exist) */}
        {visibleExperiences.length > 0 && (
          <section className="border-b border-hairline py-12">
            <SectionHeading
              eyebrow={pages.research.experienceSection.eyebrow}
              title={pages.research.experienceSection.title}
            />
            <div className="space-y-6">
              {visibleExperiences.map((exp) => (
                <article
                  key={exp.id}
                  className="border border-hairline bg-surface p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-serif text-xl font-semibold text-ink">
                      {exp.topic}
                    </h3>
                    <span className="border border-hairline bg-subtle px-2.5 py-0.5 font-mono text-xs text-secondary">
                      {exp.currentStatus}
                    </span>
                  </div>
                  <dl className="mt-4 space-y-3 text-sm text-secondary">
                    <div>
                      <dt className="font-mono text-xs uppercase text-muted">
                        Problem Investigated
                      </dt>
                      <dd className="mt-1">{exp.problemInvestigated}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs uppercase text-muted">
                        Motivation
                      </dt>
                      <dd className="mt-1">{exp.motivation}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs uppercase text-muted">
                        Methodology
                      </dt>
                      <dd className="mt-1">{exp.methodology}</dd>
                    </div>
                    {exp.tools.length > 0 && (
                      <div>
                        <dt className="font-mono text-xs uppercase text-muted">
                          Tools
                        </dt>
                        <dd className="mt-2 flex flex-wrap gap-1.5">
                          {exp.tools.map((tool) => (
                            <span
                              key={tool}
                              className="border border-hairline bg-subtle px-2 py-0.5 font-mono text-[11px] text-secondary"
                            >
                              {tool}
                            </span>
                          ))}
                        </dd>
                      </div>
                    )}
                    <div>
                      <dt className="font-mono text-xs uppercase text-muted">
                        Individual Contribution
                      </dt>
                      <dd className="mt-1">{exp.individualContribution}</dd>
                    </div>
                    {exp.supervisorOrCollaborators && (
                      <div>
                        <dt className="font-mono text-xs uppercase text-muted">
                          Supervisor / Collaborators
                        </dt>
                        <dd className="mt-1">{exp.supervisorOrCollaborators}</dd>
                      </div>
                    )}
                  </dl>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* 5. Future Research Direction */}
        <section className="pt-12">
          <SectionHeading
            eyebrow={pages.research.futureSection.eyebrow}
            title={pages.research.futureSection.title}
          />
          <p className="max-w-3xl text-base leading-relaxed text-secondary">
            {futureResearchDirection}
          </p>
        </section>
      </div>
    </PageTransition>
  );
}
