import { FileText } from 'lucide-react';
import { profile } from '../data/profile';
import { siteConfig } from '../data/siteConfig';

interface ResumeButtonProps {
  variant?: 'secondary' | 'subtle';
}

export function ResumeButton({ variant = 'secondary' }: ResumeButtonProps) {
  if (!siteConfig.features.showResumeButton) {
    return null;
  }

  const baseClass =
    variant === 'secondary'
      ? 'inline-flex items-center gap-2 rounded-md border border-hairline bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-strong hover:bg-subtle'
      : 'inline-flex items-center gap-2 rounded-md border border-hairline bg-subtle px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-strong';

  if (profile.resumeAvailable) {
    return (
      <a
        href={profile.resumePath}
        target="_blank"
        rel="noopener noreferrer"
        className={baseClass}
      >
        <FileText className="h-4 w-4 text-accent" aria-hidden="true" />
        <span>View Resume</span>
      </a>
    );
  }

  return (
    <span
      className="inline-flex cursor-default items-center gap-2 rounded-md border border-hairline bg-subtle px-4 py-2.5 text-sm text-muted"
      title="Place resume.pdf in public/documents/ and set resumeAvailable: true in src/data/profile.ts"
    >
      <FileText className="h-4 w-4" aria-hidden="true" />
      <span>Resume PDF (Coming Soon)</span>
    </span>
  );
}
