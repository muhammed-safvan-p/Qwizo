import type { ICreditTransactionRepository } from '../ports/ICreditTransactionRepository';
import type { IGetCreditTransactionsUseCase } from '../ports/IGetCreditTransactionsUseCase';
import type {
  GetCreditTransactionsInputDto,
  GetCreditTransactionsOutputDto,
} from '../dtos/GetCreditTransactionsDto';

export class GetCreditTransactionsUseCase implements IGetCreditTransactionsUseCase {
  constructor(private readonly creditTransactionRepository: ICreditTransactionRepository) {}

  async execute(input: GetCreditTransactionsInputDto): Promise<GetCreditTransactionsOutputDto> {
    const { transactions, total } = await this.creditTransactionRepository.findManyByUser(input);
    const totalPages = total === 0 ? 0 : Math.ceil(total / input.limit);

    return {
      transactions,
      pagination: {
        total,
        page: input.page,
        limit: input.limit,
        totalPages,
        hasNextPage: input.page < totalPages,
        hasPrevPage: input.page > 1,
      },
    };
  }
}
