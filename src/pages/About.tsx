import { PageTransition } from '../components/PageTransition';
import { ResumeButton } from '../components/ResumeButton';
import { SectionHeading } from '../components/SectionHeading';
import { pages } from '../data/pages';
import { profile } from '../data/profile';
import { siteConfig } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function About() {
  useDocumentMeta({
    title: pages.about.meta.title,
    description: pages.about.meta.description,
    path: '/about',
  });

  return (
    <PageTransition>
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        {/* 1. Introduction */}
        <header className="max-w-3xl border-b border-hairline pb-10">
          <p className="font-mono text-xs uppercase tracking-wider text-muted">
            {pages.about.header.eyebrow}
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {pages.about.header.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-secondary sm:text-lg">
            {profile.heroDescription}
          </p>
        </header>

        {/* 2. Academic Background */}
        <section className="border-b border-hairline py-12">
          <SectionHeading
            eyebrow={pages.about.educationSection.eyebrow}
            title={pages.about.educationSection.title}
          />
          <div className="border border-hairline bg-surface p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="font-serif text-xl font-semibold text-ink">
                  {profile.degree}
                </h3>
                <p className="mt-1 text-sm text-secondary">
                  {profile.affiliation} · {profile.location}
                </p>
              </div>

              {siteConfig.features.showCgpa && (
                <span className="border border-hairline bg-accent-tint px-3 py-1 font-mono text-xs font-medium text-accent">
                  CGPA: {profile.cgpa}
                </span>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-secondary">
              {profile.academicFocusSummary}
            </p>
          </div>
        </section>

        {/* 3. Technical Skills (Grouped lists/tags only — no percentage bars) */}
        <section className="border-b border-hairline py-12">
          <SectionHeading
            eyebrow={pages.about.skillsSection.eyebrow}
            title={pages.about.skillsSection.title}
            description={pages.about.skillsSection.description}
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {profile.skillGroups.map((group) => (
              <div
                key={group.category}
                className="border border-hairline bg-surface p-5"
              >
                <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
                  {group.category}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="border border-hairline bg-subtle px-2.5 py-1 font-mono text-xs text-ink"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Beyond Academics */}
        <section className="border-b border-hairline py-12">
          <SectionHeading
            eyebrow={pages.about.beyondAcademicsSection.eyebrow}
            title={pages.about.beyondAcademicsSection.title}
          />
          <div className="grid gap-6 md:grid-cols-2">
            {profile.beyondAcademics.map((item) => (
              <div
                key={item.title}
                className="border border-hairline bg-surface p-5"
              >
                <h3 className="font-serif text-lg font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Resume Section */}
        {siteConfig.features.showResumeButton && (
          <section className="pt-12">
            <div className="flex flex-col justify-between gap-4 border border-hairline bg-surface p-6 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-serif text-xl font-semibold text-ink">
                  {pages.about.resumeSection.title}
                </h2>
                <p className="mt-1 text-sm text-secondary">
                  {pages.about.resumeSection.description}
                </p>
              </div>
              <ResumeButton />
            </div>
          </section>
        )}
      </div>
    </PageTransition>
  );
}
