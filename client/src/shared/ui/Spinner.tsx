import { Loader2 } from 'lucide-react';
import { cn } from '@/shared/utils/cn';

export type SpinnerSize = 'sm' | 'md' | 'lg';

export interface SpinnerProps {
  size?: SpinnerSize;
  className?: string;
  label?: string;
}

const SIZE_CLASSES: Record<SpinnerSize, string> = {
  sm: 'size-4',
  md: 'size-5',
  lg: 'size-6',
};

export function Spinner({ size = 'md', className, label = 'Loading' }: SpinnerProps) {
  return (
    <Loader2
      role="status"
      aria-label={label}
      strokeWidth={2}
      className={cn(
        'animate-spin text-current motion-reduce:animate-none',
        SIZE_CLASSES[size],
        className,
      )}
    />
  );
}
