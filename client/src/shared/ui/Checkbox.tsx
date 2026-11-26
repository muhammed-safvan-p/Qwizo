import { useId, type ComponentPropsWithRef, type ReactNode } from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/shared/utils/cn';

export interface CheckboxProps extends Omit<ComponentPropsWithRef<'input'>, 'type'> {
  label?: ReactNode;
  error?: string;
}

export function Checkbox({ label, error, id, className, ...props }: CheckboxProps) {
  const generatedId = useId();
  const checkboxId = id ?? generatedId;

  return (
    <div className="flex flex-col gap-1">
      <label
        htmlFor={checkboxId}
        className={cn(
          'inline-flex cursor-pointer items-start gap-2.5 select-none',
          props.disabled && 'cursor-not-allowed opacity-60',
          className,
        )}
      >
        <span className="relative mt-0.5 flex size-4 shrink-0 items-center justify-center">
          <input
            id={checkboxId}
            type="checkbox"
            aria-invalid={Boolean(error) || undefined}
            className={cn(
              'peer size-4 cursor-pointer appearance-none rounded-[4px] border bg-bg-app transition-colors duration-150 ease-out',
              'checked:border-primary-500 checked:bg-primary-500',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-app',
              error ? 'border-danger-500' : 'border-border-default',
            )}
            {...props}
          />
          <Check
            strokeWidth={2.5}
            className="pointer-events-none absolute size-3 text-white opacity-0 transition-opacity duration-150 peer-checked:opacity-100"
          />
        </span>
        {label && <span className="text-xs leading-relaxed text-text-secondary">{label}</span>}
      </label>

      {error && <p className="text-xs text-danger-500">{error}</p>}
    </div>
  );
}
