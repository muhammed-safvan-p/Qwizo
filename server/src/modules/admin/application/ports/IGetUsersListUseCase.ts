import type { IUseCase } from '../../../../shared/application/IUseCase';
import type { GetUsersListInputDto, GetUsersListOutputDto } from '../dtos/AdminUserDto';

export type IGetUsersListUseCase = IUseCase<GetUsersListInputDto, GetUsersListOutputDto>;
