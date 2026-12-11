import type { UserCredits, UserRole } from '@/features/auth/types/auth.types';

export interface AdminUser {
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

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage?: boolean;
  hasPrevPage?: boolean;
}

export interface GetAdminUsersQuery {
  page?: number;
  limit?: number;
  search?: string;
  isSuspended?: boolean;
}

export interface GetAdminUsersResponseData {
  users: AdminUser[];
  pagination: PaginationMeta;
}

export interface GetAdminUserByIdResponseData {
  user: AdminUser;
}

export interface UpdateAdminUserStatusRequest {
  isSuspended: boolean;
}

export interface UpdateAdminUserStatusResponseData {
  user: AdminUser;
}
