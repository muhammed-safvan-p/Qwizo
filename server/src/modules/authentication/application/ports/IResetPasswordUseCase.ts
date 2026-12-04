import type { IUseCase } from '../../../../shared/application/IUseCase';
import type { ResetPasswordInputDto, ResetPasswordOutputDto } from '../dtos/ResetPasswordDto';

export type IResetPasswordUseCase = IUseCase<ResetPasswordInputDto, ResetPasswordOutputDto>;
