import siteConfigJson from './json/siteConfig.json';
import type { SiteConfig, VisibilityFlags } from '../types';

export const siteConfig: SiteConfig = siteConfigJson;

export function getVisibleItems<T extends VisibilityFlags>(items: T[]): T[] {
  return items.filter((item) => item.visible);
}

export function getHomeFeaturedItems<T extends VisibilityFlags>(items: T[]): T[] {
  return items
    .filter((item) => item.visible && item.featuredOnHome)
    .sort((a, b) => (a.homeOrder ?? 999) - (b.homeOrder ?? 999));
}
