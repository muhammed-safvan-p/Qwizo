export const AUTH_MESSAGES = {
  // Errors
  EMAIL_ALREADY_EXISTS: 'A user with this email already exists',
  INVALID_CREDENTIALS: 'Invalid credentials',
  ACCOUNT_SUSPENDED: 'Your account has been suspended',
  GOOGLE_EMAIL_NOT_VERIFIED: 'Google account email is not verified',
  GOOGLE_CODE_REQUIRED: 'Google authorization code is required',
  AUTH_TOKEN_REQUIRED: 'Authorization token is required',
  REFRESH_TOKEN_REQUIRED: 'Refresh token is required',
  USER_NO_LONGER_EXISTS: 'User no longer exists',
  REGISTRATION_NOT_FOUND: 'Registration not found',
  OTP_EXPIRED: 'OTP has expired',
  OTP_MAX_ATTEMPTS: 'Max attempts reached',
  OTP_MAX_ATTEMPTS_RETRY: 'Max attempts reached. Please request a new OTP.',
  INVALID_OTP: 'Invalid OTP',
  INVALID_OR_EXPIRED_RESET_TOKEN: 'Invalid or expired password reset token',
  FORGOT_PASSWORD_INVALID_EMAIL: 'Invalid Email.',
  FORGOT_PASSWORD_SUSPENDED: 'This Account Is Suspended.',
  FORGOT_PASSWORD_GOOGLE_ONLY: 'This Account is registered with Google. Please login using Google.',

  // Successes
  VERIFICATION_CODE_SENT: 'Verification code sent to your email',
  ACCOUNT_VERIFIED: 'Account Verified Successfully',
  LOGIN_SUCCESS: 'Login successful',
  GOOGLE_AUTH_SUCCESS: 'Google authentication successful',
  LOGOUT_SUCCESS: 'Logged out successfully',
  TOKEN_REFRESHED: 'Access token refreshed successfully',
  PROFILE_RETRIEVED: 'User profile retrieved successfully',
  FORGOT_PASSWORD_EMAIL_SENT:
    'If an account exists with this email, a password reset link has been sent.',
  RESET_TOKEN_VALID: 'Password reset token is valid',
  PASSWORD_RESET_SUCCESS: 'Your password has been reset successfully.',
} as const;
