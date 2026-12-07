import type { CreditConfig } from '../../domain/entities/CreditConfig';
import type { CreditPackInput } from '../../domain/types/CreditConfigTypes';

export interface UpdateCreditPacksInputDto {
  creditPacks: CreditPackInput[];
}

export interface UpdateCreditPacksOutputDto {
  config: CreditConfig;
}
