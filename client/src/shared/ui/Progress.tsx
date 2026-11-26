import { cn } from '@/shared/utils/cn';

export type ProgressVariant = 'primary' | 'success' | 'warning' | 'danger';

export interface ProgressProps {
  value: number;
  max?: number;
  variant?: ProgressVariant;
  label?: string;
  className?: string;
}

const FILL_CLASSES: Record<ProgressVariant, string> = {
  primary: 'bg-primary-500',
  success: 'bg-success-500',
  warning: 'bg-warning-500',
  danger: 'bg-danger-500',
};

export function Progress({
  value,
  max = 100,
  variant = 'primary',
  label,
  className,
}: ProgressProps) {
  const clamped = Math.min(Math.max(0, value), max);
  const percentage = max > 0 ? (clamped / max) * 100 : 0;

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={clamped}
      className={cn(
        'h-2 w-full overflow-hidden rounded-pill bg-neutral-200 dark:bg-neutral-800',
        className,
      )}
    >
      <div
        className={cn(
          'h-full rounded-pill transition-[width] duration-200 ease-out',
          FILL_CLASSES[variant],
        )}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}
