import type {
  GetAdminCreditTransactionsInputDto,
  GetAdminCreditTransactionsOutputDto,
} from '../dtos/GetAdminCreditTransactionsDto';

export interface IGetAdminCreditTransactionsUseCase {
  execute(input: GetAdminCreditTransactionsInputDto): Promise<GetAdminCreditTransactionsOutputDto>;
}
