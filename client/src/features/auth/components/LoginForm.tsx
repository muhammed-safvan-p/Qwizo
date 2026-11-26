import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { GoogleAuthButton } from '@/features/auth/components/GoogleAuthButton';
import { useLogin } from '@/features/auth/hooks/useLogin';
import { loginSchema, type LoginFormValues } from '@/features/auth/schemas/login.schema';
import { getHomeRouteForRole } from '@/features/auth/utils/getHomeRouteForRole';
import { Button, Input } from '@/shared/ui';

const SERVER_FIELDS = new Set<keyof LoginFormValues>(['email', 'password']);

export function LoginForm() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const { loginUser, isLoading, errorMessage, clearError } = useLogin();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    clearError();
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

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-bold text-text-primary">Welcome Back</h2>
        <p className="text-sm text-text-muted">Enter your details to access your dashboard.</p>
      </div>

      <GoogleAuthButton />

      <div className="relative flex items-center py-1">
        <div className="h-px flex-1 bg-border-default" />
        <span className="px-3 text-xs font-medium text-text-muted uppercase">or</span>
        <div className="h-px flex-1 bg-border-default" />
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-md border border-danger-500/30 bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-400"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" strokeWidth={2} />
          <span>{errorMessage}</span>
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
            <a
              href="#forgot-password"
              className="text-xs font-medium text-primary-500 transition-colors duration-150 ease-out hover:text-primary-600"
            >
              Forgot password?
            </a>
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
