import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, Eye, EyeOff } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { GoogleAuthButton } from '@/features/auth/components/GoogleAuthButton';
import { useGoogleAuth } from '@/features/auth/hooks/useGoogleAuth';
import { useRegister } from '@/features/auth/hooks/useRegister';
import { signupSchema, type SignupFormValues } from '@/features/auth/schemas/signup.schema';
import { savePendingOtpSession } from '@/features/auth/utils/otpSessionStorage';
import { Button, Checkbox, Input } from '@/shared/ui';

export interface SignupFormProps {
  onSwitchToLogin: () => void;
}

const SERVER_FIELDS = new Set<keyof SignupFormValues>([
  'fullName',
  'email',
  'password',
  'confirmPassword',
]);

export function SignupForm({ onSwitchToLogin }: SignupFormProps) {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { registerUser, isLoading, errorMessage } = useRegister();
  const { triggerGoogleAuth, isGoogleLoading, googleError, clearGoogleError } = useGoogleAuth();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
      agreed: false,
    },
  });

  const onSubmit = async (data: SignupFormValues) => {
    clearGoogleError();
    const payload = {
      fullName: data.fullName,
      email: data.email,
      password: data.password,
      confirmPassword: data.confirmPassword,
    };

    const result = await registerUser(payload, ({ path, message }) => {
      if (SERVER_FIELDS.has(path as keyof SignupFormValues)) {
        setError(path as keyof SignupFormValues, {
          type: 'server',
          message,
        });
      }
    });

    if (result) {
      savePendingOtpSession(result.email, result.expiresInSeconds);
      navigate('/verify-otp', { state: { registerPayload: payload } });
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-1 text-center">
        <h2 className="text-2xl font-bold text-text-primary">Create Your Account</h2>
        <p className="text-sm text-text-muted">Start your AI-powered learning journey today.</p>
      </div>

      <GoogleAuthButton
        onClick={triggerGoogleAuth}
        disabled={isLoading || isSubmitting || isGoogleLoading}
      />

      <div className="relative flex items-center py-1">
        <div className="h-px flex-1 bg-border-default" />
        <span className="px-3 text-xs font-medium text-text-muted uppercase">or</span>
        <div className="h-px flex-1 bg-border-default" />
      </div>

      {(errorMessage || googleError) && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-md border border-danger-500/30 bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-400"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" strokeWidth={2} />
          <span>{errorMessage || googleError}</span>
        </div>
      )}

      <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)} noValidate>
        <Input
          label="Full Name"
          type="text"
          placeholder="John Doe"
          autoComplete="name"
          error={errors.fullName?.message}
          {...register('fullName')}
        />

        <Input
          label="Email Address"
          type="email"
          placeholder="name@company.com"
          autoComplete="email"
          error={errors.email?.message}
          {...register('email')}
        />

        <Input
          label="Password"
          type={showPassword ? 'text' : 'password'}
          placeholder="Min. 8 characters"
          autoComplete="new-password"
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

        <Input
          label="Confirm Password"
          type={showConfirmPassword ? 'text' : 'password'}
          placeholder="Repeat password"
          autoComplete="new-password"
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

        <Checkbox
          error={errors.agreed?.message}
          label={
            <>
              I agree to the{' '}
              <a href="#terms" className="font-medium text-primary-500 hover:underline">
                Terms of Service
              </a>{' '}
              and{' '}
              <a href="#privacy" className="font-medium text-primary-500 hover:underline">
                Privacy Policy
              </a>
              .
            </>
          }
          {...register('agreed')}
        />

        <Button type="submit" isLoading={isSubmitting || isLoading} className="mt-1 w-full">
          Create Account
        </Button>
      </form>

      <p className="text-center text-xs text-text-muted">
        Already have an account?{' '}
        <button
          type="button"
          onClick={onSwitchToLogin}
          className="cursor-pointer font-semibold text-primary-500 hover:text-primary-600"
        >
          Sign In
        </button>
      </p>
    </div>
  );
}
