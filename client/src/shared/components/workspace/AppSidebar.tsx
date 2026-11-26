import { X } from 'lucide-react';
import { Link, NavLink } from 'react-router';
import type { NavSection } from '@/shared/components/workspace/nav.types';
import { Badge, Button } from '@/shared/ui';
import { cn } from '@/shared/utils/cn';

export interface AppSidebarProps {
  homeTo: string;
  workspaceLabel: string;
  sections: NavSection[];
  badgeValues?: Record<string, string | number>;
  isCollapsed: boolean;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

export function AppSidebar({
  homeTo,
  workspaceLabel,
  sections,
  badgeValues,
  isCollapsed,
  isMobileOpen,
  onCloseMobile,
}: AppSidebarProps) {
  const renderContent = (collapsed: boolean) => (
    <div className="flex h-full flex-col bg-bg-sidebar">
      <div
        className={cn(
          'flex h-16 items-center border-b border-border-default px-4',
          collapsed ? 'justify-center' : 'justify-between px-5',
        )}
      >
        <Link
          to={homeTo}
          onClick={onCloseMobile}
          className="flex items-center gap-3 overflow-hidden"
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary-500 text-sm font-bold text-white">
            Q
          </span>
          {!collapsed && (
            <div className="flex flex-col leading-tight">
              <span className="text-base font-bold tracking-tight text-text-primary">Qwizo</span>
              <span className="text-xs text-text-muted">{workspaceLabel}</span>
            </div>
          )}
        </Link>

        {isMobileOpen && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="lg:hidden"
          >
            <X className="size-4" strokeWidth={2} />
          </Button>
        )}
      </div>

      <nav
        aria-label={`${workspaceLabel} navigation`}
        className="flex flex-1 flex-col gap-6 overflow-y-auto px-3 py-5"
      >
        {sections.map((section) => (
          <div key={section.title} className="flex flex-col gap-1">
            {!collapsed && (
              <p className="px-3 pb-1 text-[11px] font-semibold tracking-wider text-text-muted uppercase">
                {section.title}
              </p>
            )}

            {section.items.map((item) => {
              const Icon = item.icon;
              const badgeValue =
                item.badgeKey && badgeValues ? badgeValues[item.badgeKey] : undefined;

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={onCloseMobile}
                  title={collapsed ? item.label : undefined}
                  className={({ isActive }) =>
                    cn(
                      'flex h-10 items-center rounded-md px-3 text-sm font-medium transition-colors duration-150 ease-out',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500',
                      collapsed ? 'justify-center px-0' : 'justify-between',
                      isActive
                        ? 'bg-primary-50 text-primary-600 dark:bg-primary-900/40 dark:text-primary-400'
                        : 'text-text-secondary hover:bg-neutral-100 hover:text-text-primary dark:hover:bg-neutral-800',
                    )
                  }
                >
                  <span className="flex items-center gap-3">
                    <Icon className="size-[20px] shrink-0" strokeWidth={2} />
                    {!collapsed && <span>{item.label}</span>}
                  </span>

                  {!collapsed && badgeValue !== undefined && (
                    <Badge variant="neutral">{badgeValue}</Badge>
                  )}
                </NavLink>
              );
            })}
          </div>
        ))}
      </nav>
    </div>
  );

  return (
    <>
      <aside
        className={cn(
          'hidden shrink-0 border-r border-border-default transition-[width] duration-200 ease-out lg:block',
          isCollapsed ? 'w-[72px]' : 'w-[280px]',
        )}
      >
        <div className="sticky top-0 h-screen">{renderContent(isCollapsed)}</div>
      </aside>

      {isMobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-neutral-950/40"
            aria-hidden="true"
            onClick={onCloseMobile}
          />
          <aside className="relative z-10 h-full w-[280px] border-r border-border-default shadow-lg">
            {renderContent(false)}
          </aside>
        </div>
      )}
    </>
  );
}
