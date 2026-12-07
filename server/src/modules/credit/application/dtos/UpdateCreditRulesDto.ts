import type { CreditConfig } from '../../domain/entities/CreditConfig';
import type { CreditRules } from '../../domain/types/CreditConfigTypes';

export interface UpdateCreditRulesInputDto {
  creditRules: CreditRules;
}

export interface UpdateCreditRulesOutputDto {
  config: CreditConfig;
}
