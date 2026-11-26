import type { ReactNode } from 'react';
import { cn } from '@/shared/utils/cn';

export interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-card border border-dashed border-border-default bg-bg-secondary px-6 py-12 text-center',
        className,
      )}
    >
      {icon && (
        <div className="mb-4 inline-flex size-12 items-center justify-center rounded-lg border border-border-default bg-bg-card text-text-muted">
          {icon}
        </div>
      )}
      <h4 className="text-base font-semibold text-text-primary">{title}</h4>
      {description && <p className="mt-1 max-w-sm text-sm text-text-muted">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
