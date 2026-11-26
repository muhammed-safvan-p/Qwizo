import { useState, type ReactNode } from 'react';
import { Outlet } from 'react-router';
import { AppHeader } from '@/shared/components/workspace/AppHeader';
import { AppSidebar } from '@/shared/components/workspace/AppSidebar';
import type { NavSection } from '@/shared/components/workspace/nav.types';

export interface WorkspaceLayoutProps {
  homeTo: string;
  profileTo: string;
  workspaceLabel: string;
  sections: NavSection[];
  badgeValues?: Record<string, string | number>;
  headerBadge?: ReactNode;
}

export function WorkspaceLayout({
  homeTo,
  profileTo,
  workspaceLabel,
  sections,
  badgeValues,
  headerBadge,
}: WorkspaceLayoutProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-bg-secondary text-text-primary">
      <AppSidebar
        homeTo={homeTo}
        workspaceLabel={workspaceLabel}
        sections={sections}
        badgeValues={badgeValues}
        isCollapsed={isCollapsed}
        isMobileOpen={isMobileOpen}
        onCloseMobile={() => setIsMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <AppHeader
          profileTo={profileTo}
          badge={headerBadge}
          onOpenMobileMenu={() => setIsMobileOpen(true)}
          onToggleCollapse={() => setIsCollapsed((prev) => !prev)}
        />

        <main className="mx-auto w-full max-w-[1280px] flex-1 p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
