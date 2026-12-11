import type { ApiSuccessResponse } from '@/features/auth/types/auth.types';
import type {
  CreatePaymentOrderRequest,
  CreatePaymentOrderResponseData,
  GetCreditPacksResponseData,
  GetCreditTransactionsParams,
  GetCreditTransactionsResponseData,
  VerifyPaymentRequest,
  VerifyPaymentResponseData,
} from '@/features/credits/types/credit.types';
import { apiClient } from '@/shared/api/axios';

export const creditApi = {
  async getTransactions(
    params?: GetCreditTransactionsParams,
  ): Promise<ApiSuccessResponse<GetCreditTransactionsResponseData>> {
    const { data } = await apiClient.get<ApiSuccessResponse<GetCreditTransactionsResponseData>>(
      '/credits/transactions',
      { params },
    );
    return data;
  },

  async getPacks(): Promise<ApiSuccessResponse<GetCreditPacksResponseData>> {
    const { data } =
      await apiClient.get<ApiSuccessResponse<GetCreditPacksResponseData>>('/credits/packs');
    return data;
  },

  async createOrder(
    payload: CreatePaymentOrderRequest,
  ): Promise<ApiSuccessResponse<CreatePaymentOrderResponseData>> {
    const { data } = await apiClient.post<ApiSuccessResponse<CreatePaymentOrderResponseData>>(
      '/credits/orders',
      payload,
    );
    return data;
  },

  async verifyPayment(
    payload: VerifyPaymentRequest,
  ): Promise<ApiSuccessResponse<VerifyPaymentResponseData>> {
    const { data } = await apiClient.post<ApiSuccessResponse<VerifyPaymentResponseData>>(
      '/credits/orders/verify',
      payload,
    );
    return data;
  },
};
