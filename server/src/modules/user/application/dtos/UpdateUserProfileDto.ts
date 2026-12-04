import type { User } from '../../../authentication/domain/entities/User';

export interface UpdateUserProfileInputDto {
  userId: string;
  fullName?: string;
  avatarUrl?: string | null;
}

export interface UpdateUserProfileOutputDto {
  user: User;
}
