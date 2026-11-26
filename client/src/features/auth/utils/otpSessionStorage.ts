const PENDING_OTP_KEY = 'qwizo-pending-otp';
const RESEND_COOLDOWN_SECONDS = 60;

export interface PendingOtpSession {
  email: string;
  expiresAt: number;
  resendAvailableAt: number;
}

export function savePendingOtpSession(email: string, expiresInSeconds: number): PendingOtpSession {
  const now = Date.now();
  const session: PendingOtpSession = {
    email,
    expiresAt: now + expiresInSeconds * 1000,
    resendAvailableAt: now + RESEND_COOLDOWN_SECONDS * 1000,
  };
  window.sessionStorage.setItem(PENDING_OTP_KEY, JSON.stringify(session));
  return session;
}

export function getPendingOtpSession(): PendingOtpSession | null {
  const raw = window.sessionStorage.getItem(PENDING_OTP_KEY);
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw) as Partial<PendingOtpSession>;
    if (
      typeof parsed.email === 'string' &&
      typeof parsed.expiresAt === 'number' &&
      typeof parsed.resendAvailableAt === 'number'
    ) {
      return {
        email: parsed.email,
        expiresAt: parsed.expiresAt,
        resendAvailableAt: parsed.resendAvailableAt,
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function clearPendingOtpSession(): void {
  window.sessionStorage.removeItem(PENDING_OTP_KEY);
}
