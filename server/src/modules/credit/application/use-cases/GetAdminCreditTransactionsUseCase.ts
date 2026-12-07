import type { IUserCreditStore } from '../../../authentication/application/ports/IUserCreditStore';
import type {
  GetAdminCreditTransactionsInputDto,
  GetAdminCreditTransactionsOutputDto,
} from '../dtos/GetAdminCreditTransactionsDto';
import type { ICreditTransactionRepository } from '../ports/ICreditTransactionRepository';
import type { IGetAdminCreditTransactionsUseCase } from '../ports/IGetAdminCreditTransactionsUseCase';

export class GetAdminCreditTransactionsUseCase implements IGetAdminCreditTransactionsUseCase {
  constructor(
    private readonly creditTransactionRepository: ICreditTransactionRepository,
    private readonly userCreditStore: IUserCreditStore,
  ) {}

  async execute(
    input: GetAdminCreditTransactionsInputDto,
  ): Promise<GetAdminCreditTransactionsOutputDto> {
    const [{ transactions, total }, summary] = await Promise.all([
      this.creditTransactionRepository.findManyAll(input),
      this.creditTransactionRepository.getPlatformSummary(),
    ]);

    const userMap = await this.userCreditStore.findUserSummariesByIds(
      transactions.map((tx) => tx.userId),
    );

    const totalPages = Math.ceil(total / input.limit);

    return {
      transactions: transactions.map((transaction) => ({
        transaction,
        user: userMap[transaction.userId] ?? null,
      })),
      summary,
      pagination: {
        total,
        page: input.page,
        limit: input.limit,
        totalPages,
        hasNextPage: input.page < totalPages,
        hasPrevPage: input.page > 1 && totalPages > 0,
      },
    };
  }
}
