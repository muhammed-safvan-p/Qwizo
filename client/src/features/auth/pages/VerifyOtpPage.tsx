import { useEffect, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertCircle,
  ArrowRight,
  ClipboardPaste,
  Clock,
  Gift,
  MailCheck,
  Moon,
  Pencil,
  RotateCw,
  Sun,
} from 'lucide-react';
import { Controller, useForm } from 'react-hook-form';
import { Link, Navigate, useLocation, useNavigate } from 'react-router';
import { AuthBrandPanel } from '@/features/auth/components/AuthBrandPanel';
import { OtpCodeInput } from '@/features/auth/components/OtpCodeInput';
import { useRegister } from '@/features/auth/hooks/useRegister';
import { useVerifyOtp } from '@/features/auth/hooks/useVerifyOtp';
import {
  verifyOtpSchema,
  type VerifyOtpFormValues,
} from '@/features/auth/schemas/verifyOtp.schema';
import type { RegisterRequest } from '@/features/auth/types/auth.types';
import {
  clearPendingOtpSession,
  getPendingOtpSession,
  savePendingOtpSession,
  type PendingOtpSession,
} from '@/features/auth/utils/otpSessionStorage';
import { useTheme } from '@/shared/hooks/useTheme';
import { Badge, Button, Card } from '@/shared/ui';

interface VerifyOtpLocationState {
  registerPayload?: RegisterRequest;
}

function formatCountdown(totalSeconds: number): string {
  const clamped = Math.max(0, totalSeconds);
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export default function VerifyOtpPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { resolvedTheme, toggleTheme } = useTheme();
  const { verifyOtp, isLoading, errorMessage, clearError } = useVerifyOtp();
  const { registerUser, isLoading: isResending, errorMessage: resendError } = useRegister();

  const locationState = location.state as VerifyOtpLocationState | null;
  const registerPayload = locationState?.registerPayload;

  const [pendingSession, setPendingSession] = useState<PendingOtpSession | null>(() =>
    getPendingOtpSession(),
  );
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<VerifyOtpFormValues>({
    resolver: zodResolver(verifyOtpSchema),
    defaultValues: {
      email: pendingSession?.email ?? '',
      otp: '',
    },
  });

  if (!pendingSession) {
    return <Navigate to="/signup" replace />;
  }

  const expiresRemainingSeconds = Math.max(0, Math.ceil((pendingSession.expiresAt - now) / 1000));
  const resendCooldownSeconds = Math.max(
    0,
    Math.ceil((pendingSession.resendAvailableAt - now) / 1000),
  );
  const isExpired = expiresRemainingSeconds === 0;

  const handlePasteCode = async () => {
    try {
      const text = await navigator.clipboard.readText();
      const digits = text.replace(/\D/g, '').slice(0, 6);
      if (digits) {
        clearError();
        setValue('otp', digits, { shouldValidate: true });
      }
    } catch {
      // Clipboard read permission denied or unavailable; user can paste directly into inputs
    }
  };

  const handleResend = async () => {
    if (resendCooldownSeconds > 0) return;

    if (!registerPayload) {
      clearPendingOtpSession();
      navigate('/signup');
      return;
    }

    const result = await registerUser(registerPayload);
    if (result) {
      const nextSession = savePendingOtpSession(result.email, result.expiresInSeconds);
      setPendingSession(nextSession);
      setNow(Date.now());
      clearError();
    }
  };

  const onSubmit = async (data: VerifyOtpFormValues) => {
    const ok = await verifyOtp(data);
    if (ok) {
      navigate('/dashboard', { replace: true });
    }
  };

  const combinedError = errors.otp?.message || errorMessage || resendError;

  return (
    <div className="grid min-h-screen bg-bg-app text-text-primary lg:grid-cols-2">
      <AuthBrandPanel />

      <main className="flex flex-col justify-between px-4 py-6 sm:px-8 lg:px-12">
        {/* Mobile header */}
        <div className="flex items-center justify-between lg:hidden">
          <Link to="/" className="flex items-center gap-2 text-lg font-bold text-text-primary">
            <span className="flex size-8 items-center justify-center rounded-md bg-primary-500 text-sm font-bold text-white">
              Q
            </span>
            <span>Qwizo</span>
          </Link>

          <Button
            variant="ghost"
            size="sm"
            onClick={toggleTheme}
            aria-label={resolvedTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {resolvedTheme === 'dark' ? (
              <Sun className="size-4" strokeWidth={2} />
            ) : (
              <Moon className="size-4" strokeWidth={2} />
            )}
          </Button>
        </div>

        <div className="mx-auto my-auto w-full max-w-[440px] py-8">
          <Card className="flex flex-col gap-6">
            <div className="flex flex-col items-center gap-3 text-center">
              <div className="flex size-12 items-center justify-center rounded-lg bg-primary-50 text-primary-500 dark:bg-primary-900/40 dark:text-primary-400">
                <MailCheck className="size-6" strokeWidth={2} />
              </div>

              <div className="flex flex-col gap-1.5">
                <h1 className="text-2xl font-bold text-text-primary">Check your email</h1>
                <p className="text-sm text-text-secondary">
                  We&apos;ve sent a 6-digit verification code to{' '}
                  <span className="font-medium text-text-primary">{pendingSession.email}</span>{' '}
                  <button
                    type="button"
                    onClick={() => {
                      clearPendingOtpSession();
                      navigate('/signup');
                    }}
                    className="inline-flex cursor-pointer items-center gap-1 font-medium text-primary-500 hover:text-primary-600"
                  >
                    Edit
                    <Pencil className="size-3" strokeWidth={2} />
                  </button>{' '}
                  Enter the code below to confirm your account.
                </p>
              </div>
            </div>

            {combinedError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-md border border-danger-500/30 bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-400"
              >
                <AlertCircle className="mt-0.5 size-4 shrink-0" strokeWidth={2} />
                <span>{combinedError}</span>
              </div>
            )}

            <form className="flex flex-col gap-5" onSubmit={handleSubmit(onSubmit)} noValidate>
              <div className="flex flex-col gap-3">
                <Controller
                  name="otp"
                  control={control}
                  render={({ field }) => (
                    <OtpCodeInput
                      value={field.value}
                      onChange={(val) => {
                        clearError();
                        field.onChange(val);
                      }}
                      hasError={Boolean(errors.otp || errorMessage)}
                      disabled={isExpired || isLoading || isSubmitting}
                    />
                  )}
                />

                <div className="flex items-center justify-between text-xs">
                  <span
                    className={
                      isExpired
                        ? 'inline-flex items-center gap-1.5 font-medium text-danger-500'
                        : 'inline-flex items-center gap-1.5 text-text-muted'
                    }
                  >
                    <Clock className="size-3.5" strokeWidth={2} />
                    {isExpired
                      ? 'Code expired. Please request a new one.'
                      : `Code expires in ${formatCountdown(expiresRemainingSeconds)}`}
                  </span>

                  <button
                    type="button"
                    onClick={handlePasteCode}
                    className="inline-flex cursor-pointer items-center gap-1 font-medium text-text-secondary transition-colors duration-150 hover:text-primary-500"
                  >
                    <ClipboardPaste className="size-3.5" strokeWidth={2} />
                    Paste code
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                isLoading={isSubmitting || isLoading}
                disabled={isExpired}
                rightIcon={<ArrowRight className="size-4" strokeWidth={2} />}
                className="w-full"
              >
                Verify Email
              </Button>
            </form>

            <div className="flex items-center justify-between gap-3 rounded-lg border border-primary-200 bg-primary-50/70 px-3.5 py-3 dark:border-primary-800 dark:bg-primary-900/20">
              <div className="flex items-center gap-2.5">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-bg-card text-warning-500 shadow-sm">
                  <Gift className="size-4" strokeWidth={2} />
                </span>
                <p className="text-xs font-medium text-text-primary">
                  50 free AI credits will be unlocked after verification
                </p>
              </div>
              <Badge variant="warning" className="shrink-0">
                Instant
              </Badge>
            </div>

            <div className="flex flex-col items-center gap-2 text-center">
              <div className="flex items-center gap-2 text-xs text-text-secondary">
                <span>Didn&apos;t receive the email?</span>
                {resendCooldownSeconds > 0 ? (
                  <span className="inline-flex items-center gap-1 rounded-sm border border-border-default bg-bg-secondary px-2 py-0.5 font-medium text-text-muted">
                    <RotateCw className="size-3" strokeWidth={2} />
                    {formatCountdown(resendCooldownSeconds)}
                  </span>
                ) : (
                  <button
                    type="button"
                    disabled={isResending}
                    onClick={handleResend}
                    className="cursor-pointer font-semibold text-primary-500 hover:text-primary-600 disabled:opacity-50"
                  >
                    {isResending ? 'Sending...' : 'Resend code'}
                  </button>
                )}
              </div>
              <p className="text-xs text-text-muted">
                Check your spam folder or filters if not found in your inbox.
              </p>
            </div>
          </Card>
        </div>

        <footer className="mx-auto flex w-full max-w-[440px] items-center justify-between text-xs text-text-muted">
          <span>© 2026 Qwizo</span>
          <div className="flex gap-4">
            <a href="#help" className="hover:text-text-primary">
              Help
            </a>
            <a href="#privacy" className="hover:text-text-primary">
              Privacy
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
