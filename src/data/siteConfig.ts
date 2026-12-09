import type { SiteConfig, VisibilityFlags } from '../types';

/**
 * Central Visibility & Feature Configuration
 * ------------------------------------------
 * Flip any boolean in `tabs` to `false` to:
 *   1. Remove that link from the desktop Navbar, mobile drawer, and Footer.
 *   2. Hide any Homepage section or CTA that depends on that tab.
 *   3. Return the 404 NotFound page if someone visits that route directly.
 */
export const siteConfig: SiteConfig = {
  tabs: {
    research: true,
    projects: true,
    experience: true,
    credentials: true,
    about: true,
    contact: true,
  },
  homeSections: {
    showIntroduction: true,
    showResearchInterests: true,
    showFeaturedProjects: true,
    showResearchSnapshot: true,
    showExperienceSnapshot: true,
    showCurrentlyExploring: true,
    showContactCta: true,
  },
  features: {
    showProfilePhoto: true,
    showResumeButton: true,
    showCgpa: false,
  },
};

export function getVisibleItems<T extends VisibilityFlags>(items: T[]): T[] {
  return items.filter((item) => item.visible);
}

export function getHomeFeaturedItems<T extends VisibilityFlags>(items: T[]): T[] {
  return items
    .filter((item) => item.visible && item.featuredOnHome)
    .sort((a, b) => (a.homeOrder ?? 999) - (b.homeOrder ?? 999));
}
