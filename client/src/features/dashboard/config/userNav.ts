import { ClipboardCheck, Coins, Folder, LayoutGrid, PlayCircle, Plus, Radio } from 'lucide-react';
import type { NavSection } from '@/shared/components/workspace/nav.types';

export const USER_NAV_SECTIONS: NavSection[] = [
  {
    title: 'MAIN',
    items: [{ label: 'Dashboard', to: '/dashboard', icon: LayoutGrid }],
  },
  {
    title: 'LEARN',
    items: [
      { label: 'My Tests', to: '/my-tests', icon: Folder },
      { label: 'Attempts', to: '/attempts', icon: ClipboardCheck },
    ],
  },
  {
    title: 'CREATE',
    items: [{ label: 'Create Quiz', to: '/create-quiz', icon: Plus }],
  },
  {
    title: 'LIVE',
    items: [
      { label: 'Join Live Quiz', to: '/live/join', icon: PlayCircle },
      { label: 'Host Live Quiz', to: '/live/host', icon: Radio },
    ],
  },
  {
    title: 'ACCOUNT',
    items: [
      {
        label: 'Credits',
        to: '/credits',
        icon: Coins,
        badgeKey: 'credits',
      },
    ],
  },
];
