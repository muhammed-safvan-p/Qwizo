import type { HTMLAttributes } from 'react';
import { cn } from '@/shared/utils/cn';

export function Skeleton({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'animate-pulse rounded-md bg-neutral-200 dark:bg-neutral-800 motion-reduce:animate-none',
        className,
      )}
      {...props}
    />
  );
}
