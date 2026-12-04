import type { User } from '../../../authentication/domain/entities/User';

export interface GetUserProfileInputDto {
  userId: string;
}

export interface UserProfileResponseDto {
  id: string;
  name: string;
  email: string;
  role: User['role'];
  authProvider: User['authProvider'];
  avatarUrl: string | null;
  credits: User['credits'];
  createdAt: string;
  updatedAt: string;
}

export interface GetUserProfileOutputDto {
  user: User;
}
