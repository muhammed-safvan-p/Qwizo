import { Cpu, CreditCard, LayoutGrid, Settings, Users } from 'lucide-react';
import type { NavSection } from '@/shared/components/workspace/nav.types';

export const ADMIN_NAV_SECTIONS: NavSection[] = [
  {
    title: 'MAIN',
    items: [{ label: 'Overview', to: '/admin/dashboard', icon: LayoutGrid }],
  },
  {
    title: 'MANAGEMENT',
    items: [
      { label: 'Users & Accounts', to: '/admin/users', icon: Users },
      { label: 'Credit & Revenue', to: '/admin/credits', icon: CreditCard },
    ],
  },
  {
    title: 'PLATFORM',
    items: [
      { label: 'AI Gateway & Cost', to: '/admin/ai-gateway', icon: Cpu },
      { label: 'System Settings', to: '/admin/settings', icon: Settings },
    ],
  },
];
