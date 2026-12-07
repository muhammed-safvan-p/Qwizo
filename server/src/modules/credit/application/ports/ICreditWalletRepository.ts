import type { ITransactionContext } from './ITransactionManager';

export interface CreditWalletSnapshot {
  balance: number;
  reserved: number;
  lifetimeEarned: number;
  lifetimeSpent: number;
}

export interface ICreditWalletRepository {
  addCredits(
    userId: string,
    credits: number,
    context?: ITransactionContext,
  ): Promise<CreditWalletSnapshot>;
}
