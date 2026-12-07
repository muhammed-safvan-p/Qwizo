import type { CreditWalletSnapshot } from '../ports/ICreditWalletRepository';

export interface GrantSignupBonusInputDto {
  userId: string;
}

export interface GrantSignupBonusOutputDto {
  granted: boolean;
  creditsAdded: number;
  wallet: CreditWalletSnapshot | null;
}
