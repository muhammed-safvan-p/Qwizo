import type { IUseCase } from '../../../../shared/application/IUseCase';
import type { GetUserProfileInputDto, GetUserProfileOutputDto } from '../dtos/GetUserProfileDto';

export type IGetUserProfileUseCase = IUseCase<GetUserProfileInputDto, GetUserProfileOutputDto>;
