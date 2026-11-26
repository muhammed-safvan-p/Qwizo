import { apiClient, refreshAccessToken } from '@/shared/api/axios';
import type {
  ApiSuccessResponse,
  CurrentUserResponseData,
  LoginRequest,
  LoginResponseData,
  RegisterRequest,
  RegisterResponseData,
  VerifyOtpRequest,
  VerifyOtpResponseData,
} from '@/features/auth/types/auth.types';

export const authApi = {
  async register(payload: RegisterRequest): Promise<ApiSuccessResponse<RegisterResponseData>> {
    const { data } = await apiClient.post<ApiSuccessResponse<RegisterResponseData>>(
      '/auth/register',
      payload,
    );
    return data;
  },

  async verifyOtp(payload: VerifyOtpRequest): Promise<ApiSuccessResponse<VerifyOtpResponseData>> {
    const { data } = await apiClient.post<ApiSuccessResponse<VerifyOtpResponseData>>(
      '/auth/verify-otp',
      payload,
    );
    return data;
  },

  async login(payload: LoginRequest): Promise<ApiSuccessResponse<LoginResponseData>> {
    const { data } = await apiClient.post<ApiSuccessResponse<LoginResponseData>>(
      '/auth/login',
      payload,
    );
    return data;
  },

  async refresh(): Promise<string | null> {
    return refreshAccessToken();
  },

  async getCurrentUser(): Promise<ApiSuccessResponse<CurrentUserResponseData>> {
    const { data } = await apiClient.get<ApiSuccessResponse<CurrentUserResponseData>>('/auth/me');
    return data;
  },

  async logout(): Promise<void> {
    await apiClient.post('/auth/logout');
  },
};
