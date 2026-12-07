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

export type CreditRules = Record<string, number>;
