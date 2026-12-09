import { useEffect, useRef } from 'react';
import { ExternalLink, FileText, X } from 'lucide-react';
import type { CredentialItem } from '../types';

interface CertificateModalProps {
  credential: CredentialItem | null;
  onClose: () => void;
}

export function CertificateModal({ credential, onClose }: CertificateModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!credential) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [credential, onClose]);

  if (!credential) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-4xl overflow-y-auto border border-hairline bg-surface p-6 shadow-sm sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
              <span className="border border-hairline bg-subtle px-2 py-0.5 text-secondary">
                {credential.type}
              </span>
              <span>{credential.category}</span>
            </div>
            <h2
              id="certificate-modal-title"
              className="mt-2 font-serif text-2xl font-semibold text-ink"
            >
              {credential.title}
            </h2>
            <p className="mt-1 text-sm text-secondary">
              Issued by {credential.issuer} · {credential.completionDate}
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close certificate modal"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-hairline bg-subtle text-secondary transition-colors hover:border-strong hover:text-ink"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {credential.isTemplate && (
          <div className="mt-4 border border-hairline bg-accent-tint px-4 py-2.5 font-mono text-xs text-accent">
            Template Preview — Unverified. Replace with verified details and set{' '}
            <code>visible: true</code> in <code>src/data/credentials.ts</code>.
          </div>
        )}

        <div className="mt-5">
          {credential.imageUrl ? (
            <img
              src={credential.imageUrl}
              alt={`${credential.title} certificate`}
              loading="lazy"
              className="w-full border border-hairline bg-white object-contain"
            />
          ) : credential.pdfUrl ? (
            <div className="border border-hairline bg-subtle">
              <iframe
                src={`${credential.pdfUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                title={`${credential.title} PDF certificate`}
                className="h-[520px] w-full"
              />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center border border-dashed border-strong bg-subtle px-6 py-10 text-center">
              <FileText className="h-8 w-8 text-muted" aria-hidden="true" />
              <p className="mt-2 text-sm text-secondary">
                No certificate file attached yet.
              </p>
              <p className="mt-1 font-mono text-xs text-muted">
                Place certificate file in <code>public/certificates/</code>
              </p>
            </div>
          )}
        </div>

        <p className="mt-5 text-sm leading-relaxed text-secondary">
          {credential.description}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-4">
          <div className="font-mono text-xs text-muted">
            {credential.credentialId
              ? `Credential ID: ${credential.credentialId}`
              : 'Credential ID: Not specified'}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {credential.pdfUrl && (
              <a
                href={credential.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-hairline bg-subtle px-3 py-1.5 font-mono text-xs text-ink transition-colors hover:border-strong"
              >
                <FileText className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>Open PDF</span>
              </a>
            )}
            {credential.verificationUrl && (
              <a
                href={credential.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-accent bg-accent px-3 py-1.5 font-mono text-xs text-white transition-colors hover:bg-accent-hover"
              >
                <span>Verify Credential</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
