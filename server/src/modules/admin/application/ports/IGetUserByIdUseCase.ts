import type { IUseCase } from '../../../../shared/application/IUseCase';
import type { GetUserByIdInputDto, GetUserByIdOutputDto } from '../dtos/AdminUserDto';

export type IGetUserByIdUseCase = IUseCase<GetUserByIdInputDto, GetUserByIdOutputDto>;
