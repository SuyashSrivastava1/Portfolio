import navigationJson from './json/navigation.json';
import { siteConfig } from './siteConfig';
import type { NavItem } from '../types';

const ALL_NAV_ITEMS: NavItem[] = navigationJson as NavItem[];

export function getVisibleNavItems(): NavItem[] {
  return ALL_NAV_ITEMS.filter(
    (item) => !item.tabKey || siteConfig.tabs[item.tabKey]
  );
}
