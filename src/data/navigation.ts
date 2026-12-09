import { siteConfig } from './siteConfig';
import type { NavItem } from '../types';

const ALL_NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Research', path: '/research', tabKey: 'research' },
  { label: 'Projects', path: '/projects', tabKey: 'projects' },
  { label: 'Experience', path: '/experience', tabKey: 'experience' },
  { label: 'Credentials', path: '/credentials', tabKey: 'credentials' },
  { label: 'About', path: '/about', tabKey: 'about' },
  { label: 'Contact', path: '/contact', tabKey: 'contact' },
];

export function getVisibleNavItems(): NavItem[] {
  return ALL_NAV_ITEMS.filter(
    (item) => !item.tabKey || siteConfig.tabs[item.tabKey]
  );
}
