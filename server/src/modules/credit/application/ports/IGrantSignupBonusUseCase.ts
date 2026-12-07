import type { IUseCase } from '../../../../shared/application/IUseCase';
import type {
  GrantSignupBonusInputDto,
  GrantSignupBonusOutputDto,
} from '../dtos/GrantSignupBonusDto';

export type IGrantSignupBonusUseCase = IUseCase<
  GrantSignupBonusInputDto,
  GrantSignupBonusOutputDto
>;
