import { useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink, FileText } from 'lucide-react';
import { profile } from '../data/profile';
import type { Publication } from '../types';

interface PublicationCardProps {
  publication: Publication;
}

export function PublicationCard({ publication }: PublicationCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="border border-hairline bg-surface p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="border border-hairline bg-accent-tint px-2.5 py-0.5 font-mono text-xs text-accent">
          {publication.status}
        </span>
        <span className="font-mono text-xs text-muted">{publication.year}</span>
      </div>

      <h3 className="mt-3 font-serif text-xl font-semibold text-ink">
        {publication.title}
      </h3>

      <p className="mt-2 text-sm text-secondary">
        {publication.authors.map((author, idx) => (
          <span key={author}>
            {idx > 0 && ', '}
            {author === profile.name ? (
              <strong className="font-semibold text-ink">{author}</strong>
            ) : (
              author
            )}
          </span>
        ))}
      </p>

      <p className="mt-1 font-mono text-xs text-muted">
        {publication.venue}
        {publication.doi ? ` · DOI: ${publication.doi}` : ''}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="inline-flex items-center gap-1 font-mono text-xs text-accent transition-colors hover:text-accent-hover"
        >
          <span>{expanded ? 'Hide abstract' : 'Read abstract'}</span>
          {expanded ? (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>

        {publication.pdfUrl && (
          <a
            href={publication.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-secondary transition-colors hover:text-ink"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>PDF</span>
          </a>
        )}

        {publication.officialUrl && (
          <a
            href={publication.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-secondary transition-colors hover:text-ink"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Publisher</span>
          </a>
        )}
      </div>

      {expanded && (
        <p className="mt-4 border-t border-hairline pt-4 text-sm leading-relaxed text-secondary">
          {publication.abstract}
        </p>
      )}
    </article>
  );
}
