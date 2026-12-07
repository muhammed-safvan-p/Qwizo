import type { IUseCase } from '../../../../shared/application/IUseCase';
import type {
  UpdateSignupBonusInputDto,
  UpdateSignupBonusOutputDto,
} from '../dtos/UpdateSignupBonusDto';

export type IUpdateSignupBonusUseCase = IUseCase<
  UpdateSignupBonusInputDto,
  UpdateSignupBonusOutputDto
>;
