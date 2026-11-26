import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { useForm, useWatch } from 'react-hook-form';
import { Link, useNavigate, useSearchParams } from 'react-router';
import { AuthLayout } from '@/features/auth/components/AuthLayout';
import { useResetPassword } from '@/features/auth/hooks/useResetPassword';
import {
  resetPasswordSchema,
  type ResetPasswordFormValues,
} from '@/features/auth/schemas/resetPassword.schema';
import { Button, Input, Spinner } from '@/shared/ui';
import { cn } from '@/shared/utils/cn';

const SERVER_FIELDS = new Set<keyof ResetPasswordFormValues>(['newPassword', 'confirmPassword']);

function getStrength(password: string) {
  const checks = [
    password.length >= 8,
    /[A-Z]/.test(password) && /[a-z]/.test(password),
    /[0-9]/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ];
  const score = checks.filter(Boolean).length;

  const labels = ['Too weak', 'Weak', 'Fair', 'Good', 'Strong'] as const;
  return {
    score,
    label: password ? labels[score] : '',
    hasMinLength: checks[0],
    hasCases: checks[1],
    hasNumber: checks[2],
  };
}

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get('token')?.trim() ?? '';

  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    isVerifying,
    isTokenValid,
    verifyError,
    submitReset,
    isSubmitting: isResetting,
    submitError,
    clearSubmitError,
  } = useResetPassword(token);

  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      newPassword: '',
      confirmPassword: '',
    },
  });

  const watchedPassword = useWatch({ control, name: 'newPassword' }) ?? '';
  const strength = getStrength(watchedPassword);

  const onSubmit = async (data: ResetPasswordFormValues) => {
    clearSubmitError();
    const message = await submitReset(data, ({ path, message: fieldMsg }) => {
      if (SERVER_FIELDS.has(path as keyof ResetPasswordFormValues)) {
        setError(path as keyof ResetPasswordFormValues, {
          type: 'server',
          message: fieldMsg,
        });
      }
    });

    if (message) {
      navigate('/login', {
        replace: true,
        state: { resetSuccessMessage: message },
      });
    }
  };

  if (isVerifying) {
    return (
      <AuthLayout>
        <div className="flex flex-col items-center gap-4 py-10 text-center">
          <Spinner size="lg" className="text-primary-500" />
          <p className="text-sm text-text-secondary">Verifying your password reset link...</p>
        </div>
      </AuthLayout>
    );
  }

  if (!isTokenValid) {
    return (
      <AuthLayout>
        <div className="flex flex-col items-center gap-4 py-4 text-center">
          <div className="flex size-12 items-center justify-center rounded-lg bg-red-50 text-danger-500 dark:bg-red-950/40">
            <AlertCircle className="size-6" strokeWidth={2} />
          </div>
          <div className="flex flex-col gap-1">
            <h1 className="text-xl font-bold text-text-primary">Invalid or expired link</h1>
            <p className="text-sm text-text-secondary">
              {verifyError ?? 'This password reset link is invalid or has expired.'}
            </p>
          </div>
          <Link
            to="/login"
            className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-primary-500 hover:text-primary-600"
          >
            <ArrowLeft className="size-4" strokeWidth={2} />
            Back to Sign In
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <div className="flex flex-col gap-5">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="flex size-12 items-center justify-center rounded-lg bg-primary-50 text-primary-500 dark:bg-primary-900/40 dark:text-primary-400">
            <KeyRound className="size-6" strokeWidth={2} />
          </div>
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-bold text-text-primary">Create new password</h1>
            <p className="text-sm text-text-muted">
              Please choose a strong password that you haven&apos;t used before.
            </p>
          </div>
        </div>

        {submitError && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-md border border-danger-500/30 bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-400"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0" strokeWidth={2} />
            <span>{submitError}</span>
          </div>
        )}

        <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <label htmlFor="reset-new-password" className="text-sm font-medium text-text-primary">
                New Password
              </label>
              {strength.label && (
                <span
                  className={cn(
                    'text-xs font-medium',
                    strength.score >= 3
                      ? 'text-success-500'
                      : strength.score === 2
                        ? 'text-warning-500'
                        : 'text-danger-500',
                  )}
                >
                  {strength.label}
                </span>
              )}
            </div>

            <Input
              id="reset-new-password"
              type={showNewPassword ? 'text' : 'password'}
              placeholder="Min. 8 characters"
              autoComplete="new-password"
              leftIcon={<Lock className="size-4" strokeWidth={2} />}
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowNewPassword((prev) => !prev)}
                  aria-label={showNewPassword ? 'Hide password' : 'Show password'}
                  className="cursor-pointer text-neutral-400 transition-colors duration-150 hover:text-text-primary"
                >
                  {showNewPassword ? (
                    <EyeOff className="size-4" strokeWidth={2} />
                  ) : (
                    <Eye className="size-4" strokeWidth={2} />
                  )}
                </button>
              }
              error={errors.newPassword?.message}
              {...register('newPassword')}
            />

            <div className="grid grid-cols-4 gap-1.5 pt-1">
              {Array.from({ length: 4 }).map((_, index) => (
                <span
                  key={index}
                  className={cn(
                    'h-1 rounded-pill transition-colors duration-150',
                    index < strength.score
                      ? strength.score >= 3
                        ? 'bg-success-500'
                        : strength.score === 2
                          ? 'bg-warning-500'
                          : 'bg-danger-500'
                      : 'bg-neutral-200 dark:bg-neutral-800',
                  )}
                />
              ))}
            </div>

            <ul className="flex flex-col gap-1.5 pt-1 text-xs text-text-muted">
              <li className="flex items-center gap-2">
                <CheckCircle2
                  className={cn(
                    'size-3.5',
                    strength.hasMinLength
                      ? 'text-success-500'
                      : 'text-neutral-300 dark:text-neutral-600',
                  )}
                  strokeWidth={2}
                />
                <span>At least 8 characters long</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2
                  className={cn(
                    'size-3.5',
                    strength.hasCases
                      ? 'text-success-500'
                      : 'text-neutral-300 dark:text-neutral-600',
                  )}
                  strokeWidth={2}
                />
                <span>Contains uppercase and lowercase letters</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2
                  className={cn(
                    'size-3.5',
                    strength.hasNumber
                      ? 'text-success-500'
                      : 'text-neutral-300 dark:text-neutral-600',
                  )}
                  strokeWidth={2}
                />
                <span>Contains at least 1 number</span>
              </li>
            </ul>
          </div>

          <Input
            label="Confirm New Password"
            type={showConfirmPassword ? 'text' : 'password'}
            placeholder="Repeat new password"
            autoComplete="new-password"
            leftIcon={<Lock className="size-4" strokeWidth={2} />}
            rightIcon={
              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                className="cursor-pointer text-neutral-400 transition-colors duration-150 hover:text-text-primary"
              >
                {showConfirmPassword ? (
                  <EyeOff className="size-4" strokeWidth={2} />
                ) : (
                  <Eye className="size-4" strokeWidth={2} />
                )}
              </button>
            }
            error={errors.confirmPassword?.message}
            {...register('confirmPassword')}
          />

          <div className="flex items-center gap-2.5 rounded-md border border-border-default bg-bg-secondary px-3.5 py-2.5 text-xs text-text-secondary">
            <ShieldCheck className="size-4 shrink-0 text-text-muted" strokeWidth={2} />
            <span>End-to-end encrypted password reset session</span>
          </div>

          <Button
            type="submit"
            isLoading={isSubmitting || isResetting}
            rightIcon={<ArrowRight className="size-4" strokeWidth={2} />}
            className="w-full"
          >
            Reset Password
          </Button>
        </form>

        <div className="border-t border-border-default pt-4 text-center">
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary transition-colors duration-150 hover:text-text-primary"
          >
            <ArrowLeft className="size-4" strokeWidth={2} />
            Back to Sign In
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}
