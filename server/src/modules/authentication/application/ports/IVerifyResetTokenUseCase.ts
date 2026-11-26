import type { IUseCase } from '../../../../shared/application/IUseCase.js';
import type {
  VerifyResetTokenInputDto,
  VerifyResetTokenOutputDto,
} from '../dtos/VerifyResetTokenDto.js';

export type IVerifyResetTokenUseCase = IUseCase<
  VerifyResetTokenInputDto,
  VerifyResetTokenOutputDto
>;
