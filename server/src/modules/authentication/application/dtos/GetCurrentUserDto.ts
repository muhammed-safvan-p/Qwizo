import type { User } from '../../domain/entities/User.js';

export interface GetCurrentUserInputDto {
  userId: string;
}

export interface GetCurrentUserOutputDto {
  user: User;
}
