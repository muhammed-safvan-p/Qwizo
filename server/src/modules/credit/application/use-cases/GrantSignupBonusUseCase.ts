import { CreditTransaction } from '../../domain/entities/CreditTransaction';
import { CREDIT_MESSAGES } from '../constants/creditMessages';
import type {
  GrantSignupBonusInputDto,
  GrantSignupBonusOutputDto,
} from '../dtos/GrantSignupBonusDto';
import type { ICreditConfigRepository } from '../ports/ICreditConfigRepository';
import type { ICreditTransactionRepository } from '../ports/ICreditTransactionRepository';
import type { ICreditWalletRepository } from '../ports/ICreditWalletRepository';
import type { IGrantSignupBonusUseCase } from '../ports/IGrantSignupBonusUseCase';
import type { IIdGenerator } from '../ports/IIdGenerator';
import type { ITransactionManager } from '../ports/ITransactionManager';

function isDuplicateKeyError(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    (error as { code?: unknown }).code === 11000
  );
}

export class GrantSignupBonusUseCase implements IGrantSignupBonusUseCase {
  constructor(
    private readonly creditConfigRepository: ICreditConfigRepository,
    private readonly creditWalletRepository: ICreditWalletRepository,
    private readonly creditTransactionRepository: ICreditTransactionRepository,
    private readonly idGenerator: IIdGenerator,
    private readonly transactionManager: ITransactionManager,
  ) {}

  async execute(input: GrantSignupBonusInputDto): Promise<GrantSignupBonusOutputDto> {
    const config = await this.creditConfigRepository.getConfig();
    if (!config) {
      console.warn('Skipping signup bonus: CreditConfig document not found');
      return {
        granted: false,
        creditsAdded: 0,
        wallet: null,
      };
    }

    if (config.signupBonusCredits <= 0) {
      return {
        granted: false,
        creditsAdded: 0,
        wallet: null,
      };
    }

    const bonusCredits = config.signupBonusCredits;

    try {
      return await this.transactionManager.runInTransaction(async (tx) => {
        const wallet = await this.creditWalletRepository.addCredits(input.userId, bonusCredits, tx);

        const transaction = CreditTransaction.createNew({
          id: this.idGenerator.generate(),
          userId: input.userId,
          amount: bonusCredits,
          status: 'completed',
          type: 'signup_bonus',
          description: CREDIT_MESSAGES.signupBonusDescription(bonusCredits),
          balanceAfter: wallet.balance,
        });

        await this.creditTransactionRepository.create(transaction, tx);

        return {
          granted: true,
          creditsAdded: bonusCredits,
          wallet,
        };
      });
    } catch (error) {
      if (isDuplicateKeyError(error)) {
        console.warn('Duplicate key while granting signup bonus for user:', input.userId, error);
        return {
          granted: false,
          creditsAdded: 0,
          wallet: null,
        };
      }
      throw error;
    }
  }
}
