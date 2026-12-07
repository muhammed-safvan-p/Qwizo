import type { IUseCase } from '../../../../shared/application/IUseCase';
import type { GetCreditConfigOutputDto } from '../dtos/GetCreditConfigDto';

export type IGetCreditConfigUseCase = IUseCase<void, GetCreditConfigOutputDto>;
