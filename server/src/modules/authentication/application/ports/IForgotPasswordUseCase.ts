import type { IUseCase } from '../../../../shared/application/IUseCase.js';
import type { ForgotPasswordInputDto, ForgotPasswordOutputDto } from '../dtos/ForgotPasswordDto.js';

export type IForgotPasswordUseCase = IUseCase<ForgotPasswordInputDto, ForgotPasswordOutputDto>;
