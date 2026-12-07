import type { IGrantSignupBonusUseCase } from '../../../credit/application/ports/IGrantSignupBonusUseCase';
import type { ISignupBonusService } from '../../application/ports/ISignupBonusService';
import type { UserCredits } from '../../domain/entities/User';

export class CreditSignupBonusAdapter implements ISignupBonusService {
  constructor(private readonly grantSignupBonusUseCase: IGrantSignupBonusUseCase) {}

  async grantForNewUser(userId: string): Promise<UserCredits | null> {
    try {
      const result = await this.grantSignupBonusUseCase.execute({ userId });
      return result.granted ? result.wallet : null;
    } catch (error) {
      console.error('Failed to grant signup bonus credits:', error);
      return null;
    }
  }
}
