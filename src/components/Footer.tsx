import { Link } from 'react-router-dom';
import { getVisibleNavItems } from '../data/navigation';
import { pages } from '../data/pages';
import { profile } from '../data/profile';
import { SocialLinks } from './SocialLinks';

export function Footer() {
  const navItems = getVisibleNavItems();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline bg-canvas">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-start">
          <div className="max-w-md">
            <Link
              to="/"
              className="font-serif text-lg font-semibold tracking-tight text-ink"
            >
              {profile.name}
            </Link>
            <p className="mt-1.5 text-sm text-secondary">{profile.tagline}</p>
            <p className="mt-1 font-mono text-xs text-muted">
              {profile.affiliation} · {profile.location}
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:items-end">
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="text-sm text-secondary transition-colors hover:text-accent"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <SocialLinks />
          </div>
        </div>

        <div className="mt-8 border-t border-hairline pt-6 text-xs text-muted">
          <p>
            © {year} {profile.name}. {pages.footer.builtWith}
          </p>
        </div>
      </div>
    </footer>
  );
}
