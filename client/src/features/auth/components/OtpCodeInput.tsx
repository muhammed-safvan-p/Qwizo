import { useRef, type ClipboardEvent, type KeyboardEvent } from 'react';
import { cn } from '@/shared/utils/cn';

export interface OtpCodeInputProps {
  value: string;
  onChange: (value: string) => void;
  hasError?: boolean;
  disabled?: boolean;
}

const OTP_LENGTH = 6;

export function OtpCodeInput({
  value,
  onChange,
  hasError = false,
  disabled = false,
}: OtpCodeInputProps) {
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const digits = Array.from({ length: OTP_LENGTH }, (_, i) => value[i] ?? '');

  const focusAt = (index: number) => {
    const target = inputRefs.current[Math.max(0, Math.min(index, OTP_LENGTH - 1))];
    target?.focus();
    target?.select();
  };

  const updateDigit = (index: number, raw: string) => {
    const cleaned = raw.replace(/\D/g, '');
    if (!cleaned) {
      const next = [...digits];
      next[index] = '';
      onChange(next.join(''));
      return;
    }

    // Handle multi-character paste or autofill into a single cell
    if (cleaned.length > 1) {
      const next = [...digits];
      for (let offset = 0; offset < cleaned.length && index + offset < OTP_LENGTH; offset++) {
        next[index + offset] = cleaned[offset];
      }
      onChange(next.join(''));
      focusAt(Math.min(index + cleaned.length, OTP_LENGTH - 1));
      return;
    }

    const next = [...digits];
    next[index] = cleaned;
    onChange(next.join(''));
    if (index < OTP_LENGTH - 1) {
      focusAt(index + 1);
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      if (digits[index]) {
        const next = [...digits];
        next[index] = '';
        onChange(next.join(''));
      } else if (index > 0) {
        const next = [...digits];
        next[index - 1] = '';
        onChange(next.join(''));
        focusAt(index - 1);
      }
      e.preventDefault();
    } else if (e.key === 'ArrowLeft' && index > 0) {
      e.preventDefault();
      focusAt(index - 1);
    } else if (e.key === 'ArrowRight' && index < OTP_LENGTH - 1) {
      e.preventDefault();
      focusAt(index + 1);
    }
  };

  const handlePaste = (index: number, e: ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '');
    if (!pasted) return;
    e.preventDefault();
    updateDigit(index, pasted.slice(0, OTP_LENGTH));
  };

  return (
    <div
      role="group"
      aria-label="6-digit verification code"
      className="grid grid-cols-6 gap-2 sm:gap-3"
    >
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(el) => {
            inputRefs.current[index] = el;
          }}
          type="text"
          inputMode="numeric"
          autoComplete={index === 0 ? 'one-time-code' : 'off'}
          maxLength={OTP_LENGTH}
          disabled={disabled}
          value={digit}
          placeholder="-"
          aria-label={`Digit ${index + 1}`}
          aria-invalid={hasError || undefined}
          onChange={(e) => updateDigit(index, e.target.value)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          onPaste={(e) => handlePaste(index, e)}
          onFocus={(e) => e.currentTarget.select()}
          className={cn(
            'h-12 w-full rounded-md border bg-bg-app text-center text-lg font-semibold text-text-primary transition-colors duration-150 ease-out sm:h-14 sm:text-xl',
            'placeholder:text-neutral-300 dark:placeholder:text-neutral-600',
            'focus:outline-none focus:ring-2',
            'disabled:cursor-not-allowed disabled:bg-bg-secondary disabled:opacity-60',
            hasError
              ? 'border-danger-500 focus:border-danger-500 focus:ring-danger-500/20'
              : 'border-border-default focus:border-primary-500 focus:ring-primary-500/20',
          )}
        />
      ))}
    </div>
  );
}
