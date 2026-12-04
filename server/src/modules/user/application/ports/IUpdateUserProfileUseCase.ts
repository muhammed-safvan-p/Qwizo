import type { IUseCase } from '../../../../shared/application/IUseCase';
import type {
  UpdateUserProfileInputDto,
  UpdateUserProfileOutputDto,
} from '../dtos/UpdateUserProfileDto';

export type IUpdateUserProfileUseCase = IUseCase<
  UpdateUserProfileInputDto,
  UpdateUserProfileOutputDto
>;
