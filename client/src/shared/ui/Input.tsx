import { useId, type ComponentPropsWithRef, type ReactNode } from 'react';
import { cn } from '@/shared/utils/cn';

export interface InputProps extends ComponentPropsWithRef<'input'> {
  label?: string;
  hint?: string;
  error?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export function Input({
  label,
  hint,
  error,
  leftIcon,
  rightIcon,
  id,
  className,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const describedBy = error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined;

  return (
    <div className="flex w-full flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-text-primary">
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        {leftIcon && (
          <span className="pointer-events-none absolute left-3 inline-flex text-neutral-400">
            {leftIcon}
          </span>
        )}
        <input
          id={inputId}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          className={cn(
            'h-11 w-full rounded-md border bg-bg-app px-3 text-sm text-text-primary transition-colors duration-150 ease-out',
            'placeholder:text-neutral-400',
            'focus:outline-none focus:ring-2',
            'disabled:cursor-not-allowed disabled:bg-bg-secondary disabled:opacity-60',
            error
              ? 'border-danger-500 focus:border-danger-500 focus:ring-danger-500/20'
              : 'border-border-default focus:border-primary-500 focus:ring-primary-500/20',
            leftIcon && 'pl-10',
            rightIcon && 'pr-10',
            className,
          )}
          {...props}
        />
        {rightIcon && (
          <span className="absolute right-3 inline-flex text-neutral-400">{rightIcon}</span>
        )}
      </div>

      {error ? (
        <p id={`${inputId}-error`} className="text-xs text-danger-500">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${inputId}-hint`} className="text-xs text-text-muted">
            {hint}
          </p>
        )
      )}
    </div>
  );
}
