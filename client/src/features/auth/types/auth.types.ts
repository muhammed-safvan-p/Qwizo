export interface ApiSuccessResponse<T> {
  success: true;
  message: string;
  data: T;
}

export type UserRole = 'USER' | 'ADMIN';

export interface UserCredits {
  balance: number;
  reserved: number;
  lifetimeEarned: number;
  lifetimeSpent: number;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  authProvider: 'local' | 'google';
  avatarUrl: string | null;
  credits: UserCredits;
  createdAt: string;
  updatedAt: string;
}

export interface RegisterRequest {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface RegisterResponseData {
  email: string;
  expiresInSeconds: number;
}

export interface VerifyOtpRequest {
  email: string;
  otp: string;
}

export interface VerifyOtpResponseData {
  accessToken: string;
  user: AuthUser;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponseData {
  accessToken: string;
  user: AuthUser;
}

export interface RefreshResponseData {
  accessToken: string;
}

export interface CurrentUserResponseData {
  user: AuthUser;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface VerifyResetTokenResponseData {
  valid: boolean;
}

export interface ResetPasswordRequest {
  token: string;
  newPassword: string;
  confirmPassword: string;
}
