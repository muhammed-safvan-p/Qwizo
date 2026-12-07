import type { UserCredits } from '../../domain/entities/User';

export interface UserCreditSummary {
  id: string;
  name: string;
  email: string;
}

export interface IUserCreditStore {
  incrementCredits(userId: string, credits: number, session?: unknown): Promise<UserCredits>;
  findUserSummariesByIds(userIds: string[]): Promise<Record<string, UserCreditSummary>>;
}
