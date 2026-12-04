import type { IUseCase } from '../../../../shared/application/IUseCase';
import type { ChangePasswordInputDto, ChangePasswordOutputDto } from '../dtos/ChangePasswordDto';

export type IChangePasswordUseCase = IUseCase<ChangePasswordInputDto, ChangePasswordOutputDto>;
