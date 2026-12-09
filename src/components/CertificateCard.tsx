import { Award } from 'lucide-react';
import type { CredentialItem } from '../types';

interface CertificateCardProps {
  credential: CredentialItem;
  onSelect: (credential: CredentialItem) => void;
}

export function CertificateCard({ credential, onSelect }: CertificateCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(credential)}
      className="group flex w-full flex-col justify-between border border-hairline bg-surface p-5 text-left transition-colors hover:border-strong"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="border border-hairline bg-subtle px-2 py-0.5 font-mono text-[11px] text-secondary">
            {credential.type}
          </span>
          <span className="font-mono text-xs text-muted">
            {credential.completionDate}
          </span>
        </div>

        {credential.isTemplate && (
          <p className="mt-2 font-mono text-[11px] text-accent">
            Template Preview — Unverified
          </p>
        )}

        <h3 className="mt-2.5 font-serif text-lg font-semibold text-ink transition-colors group-hover:text-accent">
          {credential.title}
        </h3>

        <p className="mt-1 text-sm text-secondary">{credential.issuer}</p>

        <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-muted">
          {credential.description}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-hairline pt-3 font-mono text-xs text-accent">
        <span>{credential.category}</span>
        <span className="inline-flex items-center gap-1">
          <Award className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Inspect</span>
        </span>
      </div>
    </button>
  );
}
