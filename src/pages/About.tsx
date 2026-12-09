import { PageTransition } from '../components/PageTransition';
import { ResumeButton } from '../components/ResumeButton';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';
import { siteConfig } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function About() {
  useDocumentMeta({
    title: 'About',
    description:
      'Academic background, technical skills, and engineering philosophy of Suyash Srivastava at VIT Chennai.',
    path: '/about',
  });

  return (
    <PageTransition>
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        {/* 1. Introduction */}
        <header className="max-w-3xl border-b border-hairline pb-10">
          <p className="font-mono text-xs uppercase tracking-wider text-muted">
            Background &amp; Perspective
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            About
          </h1>
          <p className="mt-4 text-base leading-relaxed text-secondary sm:text-lg">
            {profile.heroDescription}
          </p>
        </header>

        {/* 2. Academic Background */}
        <section className="border-b border-hairline py-12">
          <SectionHeading
            eyebrow="Education"
            title="Academic Background"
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
              Focusing on core computer science foundations—data structures and
              algorithms, theoretical computer science, operating systems,
              databases, and embedded systems—alongside practical software
              engineering.
            </p>
          </div>
        </section>

        {/* 3. Technical Skills (Grouped lists/tags only — no percentage bars) */}
        <section className="border-b border-hairline py-12">
          <SectionHeading
            eyebrow="Tools &amp; Foundations"
            title="Technical Skills"
            description="Languages, frameworks, and hardware platforms I work with."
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
            eyebrow="Practice"
            title="Beyond Academics"
          />
          <div className="grid gap-6 md:grid-cols-2">
            <div className="border border-hairline bg-surface p-5">
              <h3 className="font-serif text-lg font-semibold text-ink">
                Teaching &amp; Mentoring
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-secondary">
                Supporting undergraduate peers as a University Teaching Assistant
                has sharpened how I break down programming concepts and debug
                mental models clearly.
              </p>
            </div>
            <div className="border border-hairline bg-surface p-5">
              <h3 className="font-serif text-lg font-semibold text-ink">
                Collaborative Engineering
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-secondary">
                From campus hackathon platforms to embedded hardware prototypes,
                I enjoy building in small, focused teams where clear interfaces
                and ownership matter.
              </p>
            </div>
          </div>
        </section>

        {/* 5. Resume Section */}
        {siteConfig.features.showResumeButton && (
          <section className="pt-12">
            <div className="flex flex-col justify-between gap-4 border border-hairline bg-surface p-6 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-serif text-xl font-semibold text-ink">
                  Curriculum Vitae / Resume
                </h2>
                <p className="mt-1 text-sm text-secondary">
                  A concise summary of education, projects, and experience.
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
