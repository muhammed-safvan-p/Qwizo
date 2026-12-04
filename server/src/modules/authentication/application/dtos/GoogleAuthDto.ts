import type { User } from '../../domain/entities/User';

export interface GoogleAuthInputDto {
  code: string;
}

export interface GoogleAuthOutputDto {
  user: User;
  accessToken: string;
  refreshToken: string;
  message: string;
}
