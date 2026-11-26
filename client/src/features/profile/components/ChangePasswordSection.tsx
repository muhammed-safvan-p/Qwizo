import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, Eye, EyeOff, Lock } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useChangePassword } from '@/features/profile/hooks/useChangePassword';
import {
  changePasswordSchema,
  type ChangePasswordFormValues,
} from '@/features/profile/schemas/changePassword.schema';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
} from '@/shared/ui';

const SERVER_FIELDS = new Set<keyof ChangePasswordFormValues>([
  'currentPassword',
  'newPassword',
  'confirmPassword',
]);

export function ChangePasswordSection() {
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const { changePassword, isLoading, errorMessage, successMessage, clearFeedback } =
    useChangePassword();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (data: ChangePasswordFormValues) => {
    clearFeedback();
    const ok = await changePassword(data, ({ path, message }) => {
      if (SERVER_FIELDS.has(path as keyof ChangePasswordFormValues)) {
        setError(path as keyof ChangePasswordFormValues, {
          type: 'server',
          message,
        });
      }
    });

    if (ok) {
      reset();
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-md bg-primary-50 text-primary-500 dark:bg-primary-900/40 dark:text-primary-400">
            <Lock className="size-4" strokeWidth={2} />
          </span>
          <div>
            <CardTitle>Change Password</CardTitle>
            <CardDescription>Update your password to keep your account secure.</CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-5 border-t border-border-default pt-5">
        {errorMessage && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-md border border-danger-500/30 bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-400"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0" strokeWidth={2} />
            <span>{errorMessage}</span>
          </div>
        )}

        {successMessage && (
          <div
            role="status"
            className="flex items-start gap-2.5 rounded-md border border-success-500/30 bg-green-50 p-3 text-sm text-green-700 dark:bg-green-950/40 dark:text-green-400"
          >
            <CheckCircle2 className="mt-0.5 size-4 shrink-0" strokeWidth={2} />
            <span>{successMessage}</span>
          </div>
        )}

        <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)} noValidate>
          <Input
            label="Current Password"
            type={showCurrent ? 'text' : 'password'}
            placeholder="Enter current password"
            autoComplete="current-password"
            rightIcon={
              <button
                type="button"
                onClick={() => setShowCurrent((prev) => !prev)}
                aria-label={showCurrent ? 'Hide password' : 'Show password'}
                className="cursor-pointer text-neutral-400 transition-colors duration-150 hover:text-text-primary"
              >
                {showCurrent ? (
                  <EyeOff className="size-4" strokeWidth={2} />
                ) : (
                  <Eye className="size-4" strokeWidth={2} />
                )}
              </button>
            }
            error={errors.currentPassword?.message}
            {...register('currentPassword')}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="New Password"
              type={showNew ? 'text' : 'password'}
              placeholder="Min. 8 characters"
              autoComplete="new-password"
              hint="Include uppercase, lowercase, and a number."
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowNew((prev) => !prev)}
                  aria-label={showNew ? 'Hide password' : 'Show password'}
                  className="cursor-pointer text-neutral-400 transition-colors duration-150 hover:text-text-primary"
                >
                  {showNew ? (
                    <EyeOff className="size-4" strokeWidth={2} />
                  ) : (
                    <Eye className="size-4" strokeWidth={2} />
                  )}
                </button>
              }
              error={errors.newPassword?.message}
              {...register('newPassword')}
            />

            <Input
              label="Confirm New Password"
              type={showConfirm ? 'text' : 'password'}
              placeholder="Repeat new password"
              autoComplete="new-password"
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowConfirm((prev) => !prev)}
                  aria-label={showConfirm ? 'Hide password' : 'Show password'}
                  className="cursor-pointer text-neutral-400 transition-colors duration-150 hover:text-text-primary"
                >
                  {showConfirm ? (
                    <EyeOff className="size-4" strokeWidth={2} />
                  ) : (
                    <Eye className="size-4" strokeWidth={2} />
                  )}
                </button>
              }
              error={errors.confirmPassword?.message}
              {...register('confirmPassword')}
            />
          </div>

          <div className="flex justify-end pt-2">
            <Button type="submit" isLoading={isSubmitting || isLoading}>
              Update Password
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
