import type { IUseCase } from '../../../../shared/application/IUseCase';
import type {
  VerifyResetTokenInputDto,
  VerifyResetTokenOutputDto,
} from '../dtos/VerifyResetTokenDto';

export type IVerifyResetTokenUseCase = IUseCase<
  VerifyResetTokenInputDto,
  VerifyResetTokenOutputDto
>;
