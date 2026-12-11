export interface CreditPackConfig {
  packId: string;
  name: string;
  credits: number;
  priceINR: number;
  description: string;
  isActive: boolean;
}

export type CreditPackInput = Omit<CreditPackConfig, 'isActive'> & {
  isActive?: boolean;
};

export interface CreditConfig {
  id: string;
  signupBonusCredits: number;
  creditPacks: CreditPackConfig[];
  creditRules: Record<string, number>;
  updatedAt: string;
}

export interface GetCreditConfigResponseData {
  creditConfig: CreditConfig;
}

export interface UpdateSignupBonusRequest {
  signupBonusCredits: number;
}

export interface UpdateCreditPacksRequest {
  creditPacks: CreditPackInput[];
}

export interface UpdateCreditRulesRequest {
  creditRules: Record<string, number>;
}

export type CreditTransactionType =
  'signup_bonus' | 'purchase' | 'ai_generation' | 'manual_adjustment';

export type CreditTransactionStatus = 'pending' | 'completed' | 'failed';

export type CreditTransactionDirectionFilter = 'all' | 'earned' | 'expense';

export interface CreditTransaction {
  id: string;
  userId: string;
  paymentOrderId: string | null;
  activityKey: string | null;
  amount: number;
  status: CreditTransactionStatus;
  type: CreditTransactionType;
  description: string;
  balanceAfter: number | null;
  createdBy: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreditTransactionPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface GetCreditTransactionsParams {
  page?: number;
  limit?: number;
  direction?: 'earned' | 'expense';
}

export interface GetCreditTransactionsResponseData {
  transactions: CreditTransaction[];
  pagination: CreditTransactionPagination;
}

export interface GetCreditPacksResponseData {
  packs: CreditPackConfig[];
}

export interface CreatePaymentOrderRequest {
  packId: string;
}

export interface CreatePaymentOrderResponseData {
  orderId: string;
  razorpayOrderId: string;
  amountPaise: number;
  currency: string;
  keyId: string;
  credits: number;
  packId: string;
}

export interface VerifyPaymentRequest {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
}

export interface VerifyPaymentResponseData {
  orderId: string;
  status: 'created' | 'captured' | 'failed' | 'refunded';
  creditsAdded: number;
  balance: number | null;
  alreadyCaptured: boolean;
}

export interface AdminCreditTransactionUser {
  id: string;
  name: string;
  email: string;
}

export interface AdminCreditTransaction extends CreditTransaction {
  user: AdminCreditTransactionUser | null;
}

export interface AdminCreditTransactionsSummary {
  totalTransactions: number;
  totalCreditsEarned: number;
  totalCreditsSpent: number;
}

export interface GetAdminCreditTransactionsParams extends GetCreditTransactionsParams {
  userId?: string;
}

export interface GetAdminCreditTransactionsResponseData {
  transactions: AdminCreditTransaction[];
  summary: AdminCreditTransactionsSummary;
  pagination: CreditTransactionPagination;
}
