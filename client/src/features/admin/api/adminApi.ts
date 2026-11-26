import type {
  GetAdminUsersQuery,
  GetAdminUsersResponseData,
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
};
