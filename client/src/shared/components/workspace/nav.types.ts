import type { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
  badgeKey?: string;
}

export interface NavSection {
  title: string;
  items: NavItem[];
}
