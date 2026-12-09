import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { pages } from '../data/pages';
import { profile } from '../data/profile';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

function formatHandle(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
}

export default function Contact() {
  useDocumentMeta({
    title: pages.contact.meta.title,
    description: pages.contact.meta.description,
    path: '/contact',
  });

  return (
    <PageTransition>
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <header className="max-w-2xl border-b border-hairline pb-10">
          <p className="font-mono text-xs uppercase tracking-wider text-muted">
            {pages.contact.header.eyebrow}
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {pages.contact.header.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-secondary sm:text-lg">
            {pages.contact.header.description}
          </p>
        </header>

        <div className="mt-10 divide-y divide-hairline border-y border-hairline">
          <a
            href={`mailto:${profile.email}`}
            className="group flex items-center justify-between py-5 transition-colors"
          >
            <div className="flex items-center gap-4">
              <Mail className="h-5 w-5 text-accent" aria-hidden="true" />
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-muted">
                  {pages.contact.labels.email}
                </p>
                <p className="mt-0.5 text-base font-medium text-ink group-hover:text-accent">
                  {profile.email}
                </p>
              </div>
            </div>
            <ArrowUpRight
              className="h-4 w-4 text-muted transition-colors group-hover:text-accent"
              aria-hidden="true"
            />
          </a>

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between py-5 transition-colors"
          >
            <div className="flex items-center gap-4">
              <Github className="h-5 w-5 text-accent" aria-hidden="true" />
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-muted">
                  {pages.contact.labels.github}
                </p>
                <p className="mt-0.5 text-base font-medium text-ink group-hover:text-accent">
                  {formatHandle(profile.github)}
                </p>
              </div>
            </div>
            <ArrowUpRight
              className="h-4 w-4 text-muted transition-colors group-hover:text-accent"
              aria-hidden="true"
            />
          </a>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between py-5 transition-colors"
          >
            <div className="flex items-center gap-4">
              <Linkedin className="h-5 w-5 text-accent" aria-hidden="true" />
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-muted">
                  {pages.contact.labels.linkedin}
                </p>
                <p className="mt-0.5 text-base font-medium text-ink group-hover:text-accent">
                  {formatHandle(profile.linkedin)}
                </p>
              </div>
            </div>
            <ArrowUpRight
              className="h-4 w-4 text-muted transition-colors group-hover:text-accent"
              aria-hidden="true"
            />
          </a>

          {profile.googleScholar && (
            <a
              href={profile.googleScholar}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between py-5 transition-colors"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-muted">
                  {pages.contact.labels.googleScholar}
                </p>
                <p className="mt-0.5 text-base font-medium text-ink group-hover:text-accent">
                  {pages.contact.labels.googleScholarText}
                </p>
              </div>
              <ArrowUpRight
                className="h-4 w-4 text-muted transition-colors group-hover:text-accent"
                aria-hidden="true"
              />
            </a>
          )}

          {profile.orcid && (
            <a
              href={profile.orcid}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between py-5 transition-colors"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-muted">
                  {pages.contact.labels.orcid}
                </p>
                <p className="mt-0.5 text-base font-medium text-ink group-hover:text-accent">
                  {pages.contact.labels.orcidText}
                </p>
              </div>
              <ArrowUpRight
                className="h-4 w-4 text-muted transition-colors group-hover:text-accent"
                aria-hidden="true"
              />
            </a>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
