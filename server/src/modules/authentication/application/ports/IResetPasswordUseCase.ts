import type { IUseCase } from '../../../../shared/application/IUseCase.js';
import type { ResetPasswordInputDto, ResetPasswordOutputDto } from '../dtos/ResetPasswordDto.js';

export type IResetPasswordUseCase = IUseCase<ResetPasswordInputDto, ResetPasswordOutputDto>;
