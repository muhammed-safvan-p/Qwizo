import type { ApiSuccessResponse } from '@/features/auth/types/auth.types';
import type {
  GetAdminCreditTransactionsParams,
  GetAdminCreditTransactionsResponseData,
  GetCreditConfigResponseData,
  UpdateCreditPacksRequest,
  UpdateCreditRulesRequest,
  UpdateSignupBonusRequest,
} from '@/features/credits/types/credit.types';
import { apiClient } from '@/shared/api/axios';

export const adminCreditApi = {
  async getCreditConfig(): Promise<ApiSuccessResponse<GetCreditConfigResponseData>> {
    const { data } =
      await apiClient.get<ApiSuccessResponse<GetCreditConfigResponseData>>('/admin/credit-config');
    return data;
  },

  async updateSignupBonus(
    payload: UpdateSignupBonusRequest,
  ): Promise<ApiSuccessResponse<GetCreditConfigResponseData>> {
    const { data } = await apiClient.patch<ApiSuccessResponse<GetCreditConfigResponseData>>(
      '/admin/credit-config/signup-bonus',
      payload,
    );
    return data;
  },

  async updateCreditPacks(
    payload: UpdateCreditPacksRequest,
  ): Promise<ApiSuccessResponse<GetCreditConfigResponseData>> {
    const { data } = await apiClient.patch<ApiSuccessResponse<GetCreditConfigResponseData>>(
      '/admin/credit-config/credit-packs',
      payload,
    );
    return data;
  },

  async updateCreditRules(
    payload: UpdateCreditRulesRequest,
  ): Promise<ApiSuccessResponse<GetCreditConfigResponseData>> {
    const { data } = await apiClient.patch<ApiSuccessResponse<GetCreditConfigResponseData>>(
      '/admin/credit-config/credit-rules',
      payload,
    );
    return data;
  },

  async getTransactions(
    params?: GetAdminCreditTransactionsParams,
  ): Promise<ApiSuccessResponse<GetAdminCreditTransactionsResponseData>> {
    const { data } = await apiClient.get<
      ApiSuccessResponse<GetAdminCreditTransactionsResponseData>
    >('/admin/credit-transactions', { params });
    return data;
  },
};
