import type { CreditPackConfig, CreditRules } from '../../domain/types/CreditConfigTypes';

export interface CreditConfigResponseDto {
  id: string;
  signupBonusCredits: number;
  creditPacks: CreditPackConfig[];
  creditRules: CreditRules;
  updatedAt: string;
}
