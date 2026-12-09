import { BookOpen, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';

interface SocialLinksProps {
  showLabels?: boolean;
  className?: string;
}

export function SocialLinks({ showLabels = true, className = '' }: SocialLinksProps) {
  return (
    <div className={`flex flex-wrap items-center gap-4 ${className}`}>
      <a
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-sm text-secondary transition-colors hover:text-accent"
        aria-label="GitHub profile"
      >
        <Github className="h-4 w-4" aria-hidden="true" />
        {showLabels && <span>GitHub</span>}
      </a>

      <a
        href={profile.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-sm text-secondary transition-colors hover:text-accent"
        aria-label="LinkedIn profile"
      >
        <Linkedin className="h-4 w-4" aria-hidden="true" />
        {showLabels && <span>LinkedIn</span>}
      </a>

      <a
        href={`mailto:${profile.email}`}
        className="inline-flex items-center gap-1.5 text-sm text-secondary transition-colors hover:text-accent"
        aria-label="Send email"
      >
        <Mail className="h-4 w-4" aria-hidden="true" />
        {showLabels && <span>Email</span>}
      </a>

      {profile.googleScholar && (
        <a
          href={profile.googleScholar}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm text-secondary transition-colors hover:text-accent"
          aria-label="Google Scholar profile"
        >
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          {showLabels && <span>Google Scholar</span>}
        </a>
      )}

      {profile.orcid && (
        <a
          href={profile.orcid}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-secondary transition-colors hover:text-accent"
          aria-label="ORCID profile"
        >
          <span>ORCID</span>
        </a>
      )}
    </div>
  );
}
