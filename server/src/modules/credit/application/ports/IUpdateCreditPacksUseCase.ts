import type { IUseCase } from '../../../../shared/application/IUseCase';
import type {
  UpdateCreditPacksInputDto,
  UpdateCreditPacksOutputDto,
} from '../dtos/UpdateCreditPacksDto';

export type IUpdateCreditPacksUseCase = IUseCase<
  UpdateCreditPacksInputDto,
  UpdateCreditPacksOutputDto
>;
