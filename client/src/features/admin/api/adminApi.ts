import type {
  GetAdminUserByIdResponseData,
  GetAdminUsersQuery,
  GetAdminUsersResponseData,
  UpdateAdminUserStatusRequest,
  UpdateAdminUserStatusResponseData,
} from '@/features/admin/types/admin.types';
import type { ApiSuccessResponse } from '@/features/auth/types/auth.types';
import { apiClient } from '@/shared/api/axios';

export const adminApi = {
  async getUsers(
    params: GetAdminUsersQuery,
  ): Promise<ApiSuccessResponse<GetAdminUsersResponseData>> {
    const { data } = await apiClient.get<ApiSuccessResponse<GetAdminUsersResponseData>>(
      '/admin/users',
      { params },
    );
    return data;
  },

  async getUserById(userId: string): Promise<ApiSuccessResponse<GetAdminUserByIdResponseData>> {
    const { data } = await apiClient.get<ApiSuccessResponse<GetAdminUserByIdResponseData>>(
      `/admin/users/${userId}`,
    );
    return data;
  },

  async updateUserStatus(
    userId: string,
    payload: UpdateAdminUserStatusRequest,
  ): Promise<ApiSuccessResponse<UpdateAdminUserStatusResponseData>> {
    const { data } = await apiClient.patch<ApiSuccessResponse<UpdateAdminUserStatusResponseData>>(
      `/admin/users/${userId}/status`,
      payload,
    );
    return data;
  },
};
