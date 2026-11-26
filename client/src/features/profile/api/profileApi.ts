import type { ApiSuccessResponse } from '@/features/auth/types/auth.types';
import type {
  ChangePasswordRequest,
  ProfileResponseData,
  UpdateProfileRequest,
} from '@/features/profile/types/profile.types';
import { apiClient } from '@/shared/api/axios';

export const profileApi = {
  async getProfile(): Promise<ApiSuccessResponse<ProfileResponseData>> {
    const { data } = await apiClient.get<ApiSuccessResponse<ProfileResponseData>>('/users/profile');
    return data;
  },

  async updateProfile(
    payload: UpdateProfileRequest,
  ): Promise<ApiSuccessResponse<ProfileResponseData>> {
    const { data } = await apiClient.patch<ApiSuccessResponse<ProfileResponseData>>(
      '/users/profile',
      payload,
    );
    return data;
  },

  async changePassword(payload: ChangePasswordRequest): Promise<ApiSuccessResponse<null>> {
    const { data } = await apiClient.patch<ApiSuccessResponse<null>>(
      '/users/change-password',
      payload,
    );
    return data;
  },
};
