import type { IUseCase } from '../../../../shared/application/IUseCase';
import type {
  GetCreditTransactionsInputDto,
  GetCreditTransactionsOutputDto,
} from '../dtos/GetCreditTransactionsDto';

export type IGetCreditTransactionsUseCase = IUseCase<
  GetCreditTransactionsInputDto,
  GetCreditTransactionsOutputDto
>;
