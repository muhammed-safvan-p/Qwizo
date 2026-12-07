import type { UserCredits } from '../../domain/entities/User';

export interface ISignupBonusService {
  grantForNewUser(userId: string): Promise<UserCredits | null>;
}
