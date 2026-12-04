import type { IUseCase } from '../../../../shared/application/IUseCase';
import type { ForgotPasswordInputDto, ForgotPasswordOutputDto } from '../dtos/ForgotPasswordDto';

export type IForgotPasswordUseCase = IUseCase<ForgotPasswordInputDto, ForgotPasswordOutputDto>;
