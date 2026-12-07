import type { IUseCase } from '../../../../shared/application/IUseCase';
import type { GetCreditPacksInputDto, GetCreditPacksOutputDto } from '../dtos/GetCreditPacksDto';

export type IGetCreditPacksUseCase = IUseCase<GetCreditPacksInputDto, GetCreditPacksOutputDto>;
