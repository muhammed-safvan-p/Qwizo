import type { IUseCase } from '../../../../shared/application/IUseCase';
import type { GetCurrentUserInputDto, GetCurrentUserOutputDto } from '../dtos/GetCurrentUserDto';

export type IGetCurrentUserUseCase = IUseCase<GetCurrentUserInputDto, GetCurrentUserOutputDto>;
