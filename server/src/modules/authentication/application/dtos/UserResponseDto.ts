import type { UserRole } from '../../domain/types/UserRole';
import type { UserCredits } from '../../domain/entities/User';

export interface UserResponseDto {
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
