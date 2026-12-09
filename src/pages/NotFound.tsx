import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { siteConfig } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function NotFound() {
  useDocumentMeta({
    title: 'Page Not Found',
    description: 'The requested page could not be found.',
    path: '/404',
  });

  return (
    <PageTransition>
      <div className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
        <p className="font-mono text-xs uppercase tracking-wider text-muted">
          404 · Not Found
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          This page is not available.
        </h1>
        <p className="mt-4 text-base text-secondary">
          The route you requested does not exist or is currently hidden.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-md border border-accent bg-accent px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return Home</span>
          </Link>

          {siteConfig.tabs.projects && (
            <Link
              to="/projects"
              className="inline-flex items-center rounded-md border border-hairline bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-strong"
            >
              Browse Projects
            </Link>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
