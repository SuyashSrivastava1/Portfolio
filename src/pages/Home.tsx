import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ExperienceCard } from '../components/ExperienceCard';
import { PageTransition } from '../components/PageTransition';
import { ProjectCard } from '../components/ProjectCard';
import { ResumeButton } from '../components/ResumeButton';
import { SectionHeading } from '../components/SectionHeading';
import { SocialLinks } from '../components/SocialLinks';
import { experiences } from '../data/experience';
import { pages } from '../data/pages';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { publications, researchInterests } from '../data/research';
import {
  getHomeFeaturedItems,
  getVisibleItems,
  siteConfig,
} from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function Home() {
  useDocumentMeta({
    title: pages.home.meta.title,
    description: pages.home.meta.description,
    path: '/',
  });

  const featuredInterests = getHomeFeaturedItems(researchInterests);
  const featuredProjects = getHomeFeaturedItems(projects);
  const featuredExperiences = getHomeFeaturedItems(experiences);
  const visiblePublications = getVisibleItems(publications);

  const showResearchInterests =
    siteConfig.tabs.research &&
    siteConfig.homeSections.showResearchInterests &&
    featuredInterests.length > 0;

  const showFeaturedProjects =
    siteConfig.tabs.projects &&
    siteConfig.homeSections.showFeaturedProjects &&
    featuredProjects.length > 0;

  const showResearchSnapshot =
    siteConfig.tabs.research && siteConfig.homeSections.showResearchSnapshot;

  const showExperienceSnapshot =
    siteConfig.tabs.experience &&
    siteConfig.homeSections.showExperienceSnapshot &&
    featuredExperiences.length > 0;

  const primaryCta = siteConfig.tabs.projects
    ? { label: pages.home.primaryCtaLabels.projects, to: '/projects' }
    : siteConfig.tabs.research
      ? { label: pages.home.primaryCtaLabels.research, to: '/research' }
      : { label: pages.home.primaryCtaLabels.about, to: '/about' };

  return (
    <PageTransition>
      {/* 1. Hero */}
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className={siteConfig.features.showProfilePhoto ? 'lg:col-span-8' : 'lg:col-span-10'}>
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              {profile.introLabel}
            </p>
            <h1 className="mt-3 font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-ink sm:text-5xl">
              {profile.tagline}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-secondary sm:text-lg">
              {profile.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to={primaryCta.to}
                className="inline-flex items-center gap-2 rounded-md border border-accent bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
              >
                <span>{primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <ResumeButton />
            </div>

            <div className="mt-7">
              <SocialLinks />
            </div>
          </div>

          {siteConfig.features.showProfilePhoto && (
            <div className="lg:col-span-4">
              <div className="mx-auto max-w-[260px] lg:max-w-none">
                {profile.photoUrl ? (
                  <img
                    src={profile.photoUrl}
                    alt={`${profile.name} portrait`}
                    className="aspect-4/5 w-full border border-hairline object-cover"
                  />
                ) : (
                  <div className="flex aspect-4/5 flex-col items-center justify-center border border-hairline bg-subtle p-6 text-center">
                    <span className="font-serif text-3xl font-semibold text-ink">
                      {profile.monogram}
                    </span>
                    <span className="mt-2 font-mono text-[11px] uppercase tracking-wider text-muted">
                      {pages.common.portraitPlaceholderLabel}
                    </span>
                    <span className="mt-1 text-xs text-muted">
                      {pages.common.portraitPlaceholderHint}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 2. Introduction */}
      {siteConfig.homeSections.showIntroduction && (
        <section className="border-t border-hairline">
          <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
            <div className="grid gap-6 md:grid-cols-12">
              <div className="md:col-span-4">
                <h2 className="font-serif text-2xl font-semibold text-ink">
                  {profile.introductionTitle}
                </h2>
              </div>
              <div className="space-y-4 text-base leading-relaxed text-secondary md:col-span-8">
                {profile.introductionParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. Research Interests */}
      {showResearchInterests && (
        <section className="border-t border-hairline">
          <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
            <SectionHeading
              eyebrow={pages.home.researchInterests.eyebrow}
              title={pages.home.researchInterests.title}
              description={pages.home.researchInterests.description}
              action={
                <Link
                  to="/research"
                  className="inline-flex items-center gap-1 font-mono text-xs text-accent transition-colors hover:text-accent-hover"
                >
                  <span>{pages.home.researchInterests.actionLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              }
            />

            <div className="grid gap-6 sm:grid-cols-2">
              {featuredInterests.map((interest) => (
                <article
                  key={interest.id}
                  className="border border-hairline bg-surface p-5"
                >
                  <h3 className="font-serif text-lg font-semibold text-ink">
                    {interest.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-secondary">
                    {interest.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. Featured Projects */}
      {showFeaturedProjects && (
        <section className="border-t border-hairline">
          <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
            <SectionHeading
              eyebrow={pages.home.featuredProjects.eyebrow}
              title={pages.home.featuredProjects.title}
              description={pages.home.featuredProjects.description}
              action={
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-1 font-mono text-xs text-accent transition-colors hover:text-accent-hover"
                >
                  <span>{pages.home.featuredProjects.actionLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              }
            />

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. Research Snapshot */}
      {showResearchSnapshot && (
        <section className="border-t border-hairline">
          <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
            <div className="border border-hairline bg-surface p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                <div className="max-w-2xl">
                  <p className="font-mono text-xs uppercase tracking-wider text-muted">
                    {pages.home.researchSnapshot.eyebrow}
                  </p>
                  <h2 className="mt-2 font-serif text-2xl font-semibold text-ink">
                    {pages.home.researchSnapshot.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-secondary">
                    {visiblePublications.length > 0
                      ? `${visiblePublications.length} ${pages.home.researchSnapshot.verifiedCountSuffix}`
                      : pages.home.researchSnapshot.emptySummary}
                  </p>
                </div>
                <Link
                  to="/research"
                  className="inline-flex shrink-0 items-center gap-2 rounded-md border border-hairline bg-subtle px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-strong"
                >
                  <span>{pages.home.researchSnapshot.actionLabel}</span>
                  <ArrowRight className="h-4 w-4 text-accent" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 6. Experience Snapshot */}
      {showExperienceSnapshot && (
        <section className="border-t border-hairline">
          <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
            <SectionHeading
              eyebrow={pages.home.experienceSnapshot.eyebrow}
              title={pages.home.experienceSnapshot.title}
              action={
                <Link
                  to="/experience"
                  className="inline-flex items-center gap-1 font-mono text-xs text-accent transition-colors hover:text-accent-hover"
                >
                  <span>{pages.home.experienceSnapshot.actionLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              }
            />

            <div className="max-w-3xl">
              {featuredExperiences.map((exp) => (
                <ExperienceCard key={exp.id} experience={exp} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. Currently Exploring */}
      {siteConfig.homeSections.showCurrentlyExploring &&
        profile.currentlyExploring.length > 0 && (
          <section className="border-t border-hairline">
            <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
              <SectionHeading
                eyebrow={pages.home.currentlyExploring.eyebrow}
                title={pages.home.currentlyExploring.title}
                description={pages.home.currentlyExploring.description}
              />

              <div className="divide-y divide-hairline border-y border-hairline">
                {profile.currentlyExploring.map((item) => (
                  <div
                    key={item.topic}
                    className="grid gap-2 py-4 sm:grid-cols-12 sm:items-baseline"
                  >
                    <h3 className="font-serif text-base font-semibold text-ink sm:col-span-4">
                      {item.topic}
                    </h3>
                    <p className="text-sm text-secondary sm:col-span-8">
                      {item.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

      {/* 8. Contact CTA */}
      {siteConfig.homeSections.showContactCta && (
        <section className="border-t border-hairline">
          <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
            <div className="flex flex-col justify-between gap-6 border border-hairline bg-surface p-6 sm:flex-row sm:items-center sm:p-8">
              <div className="max-w-xl">
                <h2 className="font-serif text-2xl font-semibold text-ink">
                  {pages.home.contactCta.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-secondary">
                  {pages.home.contactCta.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-md border border-accent bg-accent px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{pages.home.contactCta.emailLabel}</span>
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-hairline bg-subtle px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-strong"
                >
                  <Linkedin className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>{pages.home.contactCta.linkedinLabel}</span>
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-hairline bg-subtle px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-strong"
                >
                  <Github className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>{pages.home.contactCta.githubLabel}</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      )}
    </PageTransition>
  );
}
