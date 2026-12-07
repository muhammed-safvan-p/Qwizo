import type { CreditPackConfig } from '../../domain/types/CreditConfigTypes';

export type GetCreditPacksInputDto = void;

export interface GetCreditPacksOutputDto {
  packs: CreditPackConfig[];
}
