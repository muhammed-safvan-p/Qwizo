import type { IUseCase } from '../../../../shared/application/IUseCase';
import type { UpdateUserStatusInputDto, UpdateUserStatusOutputDto } from '../dtos/AdminUserDto';

export type IUpdateUserStatusUseCase = IUseCase<
  UpdateUserStatusInputDto,
  UpdateUserStatusOutputDto
>;
