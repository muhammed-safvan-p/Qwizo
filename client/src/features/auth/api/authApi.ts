import { apiClient, refreshAccessToken } from '@/shared/api/axios';
import type {
  ApiSuccessResponse,
  CurrentUserResponseData,
  ForgotPasswordRequest,
  LoginRequest,
  LoginResponseData,
  RegisterRequest,
  RegisterResponseData,
  ResetPasswordRequest,
  VerifyOtpRequest,
  VerifyOtpResponseData,
  VerifyResetTokenResponseData,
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

  async googleAuth(code: string): Promise<ApiSuccessResponse<LoginResponseData>> {
    const { data } = await apiClient.post<ApiSuccessResponse<LoginResponseData>>('/auth/google', {
      code,
    });
    return data;
  },

  async refresh(): Promise<string | null> {
    return refreshAccessToken();
  },

  async getCurrentUser(): Promise<ApiSuccessResponse<CurrentUserResponseData>> {
    const { data } = await apiClient.get<ApiSuccessResponse<CurrentUserResponseData>>('/auth/me');
    return data;
  },

  async forgotPassword(payload: ForgotPasswordRequest): Promise<ApiSuccessResponse<null>> {
    const { data } = await apiClient.post<ApiSuccessResponse<null>>(
      '/auth/forgot-password',
      payload,
    );
    return data;
  },

  async verifyResetToken(token: string): Promise<ApiSuccessResponse<VerifyResetTokenResponseData>> {
    const { data } = await apiClient.get<ApiSuccessResponse<VerifyResetTokenResponseData>>(
      '/auth/reset-password/verify',
      { params: { token } },
    );
    return data;
  },

  async resetPassword(payload: ResetPasswordRequest): Promise<ApiSuccessResponse<null>> {
    const { data } = await apiClient.post<ApiSuccessResponse<null>>(
      '/auth/reset-password',
      payload,
    );
    return data;
  },

  async logout(): Promise<void> {
    await apiClient.post('/auth/logout');
  },
};
