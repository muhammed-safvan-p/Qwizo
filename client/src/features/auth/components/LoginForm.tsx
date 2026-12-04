import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useLocation, useNavigate } from 'react-router';
import { z } from 'zod';
import { GoogleAuthButton } from '@/features/auth/components/GoogleAuthButton';
import { useForgotPassword } from '@/features/auth/hooks/useForgotPassword';
import { useGoogleAuth } from '@/features/auth/hooks/useGoogleAuth';
import { useLogin } from '@/features/auth/hooks/useLogin';
import { loginSchema, type LoginFormValues } from '@/features/auth/schemas/login.schema';
import { getHomeRouteForRole } from '@/features/auth/utils/getHomeRouteForRole';
import { Button, Input } from '@/shared/ui';

const SERVER_FIELDS = new Set<keyof LoginFormValues>(['email', 'password']);
const emailSchema = z
  .string()
  .trim()
  .min(1, 'Enter your email address first to reset your password')
  .email('Please enter a valid email address');

interface LoginLocationState {
  resetSuccessMessage?: string;
}

export function LoginForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);

  const locationState = location.state as LoginLocationState | null;
  const resetSuccessBanner = locationState?.resetSuccessMessage ?? null;

  const { loginUser, isLoading, errorMessage, clearError } = useLogin();
  const { triggerGoogleAuth, isGoogleLoading, googleError, clearGoogleError } = useGoogleAuth();
  const {
    sendResetLink,
    isSending,
    errorMessage: forgotError,
    successMessage: forgotSuccess,
    clearFeedback: clearForgotFeedback,
  } = useForgotPassword();

  const {
    register,
    handleSubmit,
    getValues,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const handleForgotPassword = async () => {
    clearError();
    clearForgotFeedback();

    const parsed = emailSchema.safeParse(getValues('email'));
    if (!parsed.success) {
      setError('email', {
        type: 'manual',
        message: parsed.error.issues[0]?.message ?? 'Enter a valid email address',
      });
      return;
    }

    clearErrors('email');
    await sendResetLink(parsed.data);
  };

  const onSubmit = async (data: LoginFormValues) => {
    clearError();
    clearGoogleError();
    clearForgotFeedback();

    const loggedInUser = await loginUser(data, ({ path, message }) => {
      if (SERVER_FIELDS.has(path as keyof LoginFormValues)) {
        setError(path as keyof LoginFormValues, {
          type: 'server',
          message,
        });
      }
    });

    if (loggedInUser) {
      navigate(getHomeRouteForRole(loggedInUser.role), { replace: true });
    }
  };

  const alertError = errorMessage || googleError || forgotError;
  const alertSuccess = forgotSuccess || resetSuccessBanner;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-bold text-text-primary">Welcome Back</h2>
        <p className="text-sm text-text-muted">Enter your details to access your dashboard.</p>
      </div>

      <GoogleAuthButton
        onClick={() => {
          clearError();
          clearForgotFeedback();
          triggerGoogleAuth();
        }}
        disabled={isLoading || isSubmitting || isGoogleLoading}
      />

      <div className="relative flex items-center py-1">
        <div className="h-px flex-1 bg-border-default" />
        <span className="px-3 text-xs font-medium text-text-muted uppercase">or</span>
        <div className="h-px flex-1 bg-border-default" />
      </div>

      {alertError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-md border border-danger-500/30 bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-400"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" strokeWidth={2} />
          <span>{alertError}</span>
        </div>
      )}

      {alertSuccess && !alertError && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-md border border-success-500/30 bg-green-50 p-3 text-sm text-green-700 dark:bg-green-950/40 dark:text-green-400"
        >
          <CheckCircle2 className="mt-0.5 size-4 shrink-0" strokeWidth={2} />
          <span>{alertSuccess}</span>
        </div>
      )}

      <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)} noValidate>
        <Input
          label="Email Address"
          type="email"
          placeholder="name@organization.com"
          autoComplete="email"
          leftIcon={<Mail className="size-4" strokeWidth={2} />}
          error={errors.email?.message}
          {...register('email')}
        />

        <div className="relative flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label htmlFor="login-password" className="text-sm font-medium text-text-primary">
              Password
            </label>
            <button
              type="button"
              disabled={isSending}
              onClick={() => void handleForgotPassword()}
              className="cursor-pointer text-xs font-medium text-primary-500 transition-colors duration-150 ease-out hover:text-primary-600 disabled:opacity-50"
            >
              {isSending ? 'Sending link...' : 'Forgot password?'}
            </button>
          </div>
          <Input
            id="login-password"
            type={showPassword ? 'text' : 'password'}
            placeholder="••••••••"
            autoComplete="current-password"
            leftIcon={<Lock className="size-4" strokeWidth={2} />}
            rightIcon={
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="cursor-pointer text-neutral-400 transition-colors duration-150 hover:text-text-primary"
              >
                {showPassword ? (
                  <EyeOff className="size-4" strokeWidth={2} />
                ) : (
                  <Eye className="size-4" strokeWidth={2} />
                )}
              </button>
            }
            error={errors.password?.message}
            {...register('password')}
          />
        </div>

        <Button type="submit" isLoading={isSubmitting || isLoading} className="mt-1 w-full">
          Sign In
        </Button>
      </form>
    </div>
  );
}
