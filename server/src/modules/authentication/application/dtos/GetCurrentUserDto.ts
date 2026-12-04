import type { User } from '../../domain/entities/User';

export interface GetCurrentUserInputDto {
  userId: string;
}

export interface GetCurrentUserOutputDto {
  user: User;
}
