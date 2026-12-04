import { User } from '../../../authentication/domain/entities/User';

export interface LoginInputDto {
  email: string;
  password: string;
}

export interface LoginOutputDto {
  user: User;
  accessToken: string;
  refreshToken: string;
  message: string;
}
