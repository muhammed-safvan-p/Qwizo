import type { IUserCreditStore } from '../../../authentication/application/ports/IUserCreditStore';
import type {
  CreditWalletSnapshot,
  ICreditWalletRepository,
} from '../../application/ports/ICreditWalletRepository';
import type { ITransactionContext } from '../../application/ports/ITransactionManager';
import { toClientSession } from '../services/MongoTransactionManager';

export class MongoCreditWalletRepository implements ICreditWalletRepository {
  constructor(private readonly userCreditStore: IUserCreditStore) {}

  async addCredits(
    userId: string,
    credits: number,
    context?: ITransactionContext,
  ): Promise<CreditWalletSnapshot> {
    const session = toClientSession(context);
    return this.userCreditStore.incrementCredits(userId, credits, session);
  }
}
