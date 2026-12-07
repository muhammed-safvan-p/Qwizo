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
