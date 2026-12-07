import type { CreditConfig } from '../../domain/entities/CreditConfig';

export interface UpdateSignupBonusInputDto {
  signupBonusCredits: number;
}

export interface UpdateSignupBonusOutputDto {
  config: CreditConfig;
}
