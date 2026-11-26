import type { AuthUser } from '@/features/auth/types/auth.types';

export interface ProfileResponseData {
  profile: AuthUser;
}

export interface UpdateProfileRequest {
  fullName?: string;
  avatarUrl?: string | null;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}
