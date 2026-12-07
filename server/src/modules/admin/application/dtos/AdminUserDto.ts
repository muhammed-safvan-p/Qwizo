import type { User, UserCredits } from '../../../authentication/domain/entities/User';
import type { UserRole } from '../../../authentication/domain/types/UserRole';

export interface GetUsersListInputDto {
  page: number;
  limit: number;
  search?: string;
  isSuspended?: boolean;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface GetUsersListOutputDto {
  users: User[];
  pagination: PaginationMeta;
}

export interface GetUserByIdInputDto {
  userId: string;
}

export interface GetUserByIdOutputDto {
  user: User;
}

export interface UpdateUserStatusInputDto {
  adminId: string;
  userId: string;
  isSuspended: boolean;
}

export interface UpdateUserStatusOutputDto {
  user: User;
  message: string;
}

export interface AdminUserResponseDto {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl: string | null;
  isSuspended: boolean;
  authProvider: 'local' | 'google';
  credits: UserCredits;
  createdAt: string;
  updatedAt: string;
}
