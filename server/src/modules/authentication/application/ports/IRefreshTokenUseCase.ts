import type { IUseCase } from '../../../../shared/application/IUseCase';
import type { RefreshTokenInputDto, RefreshTokenOutputDto } from '../dtos/RefreshTokenDto';

export type IRefreshTokenUseCase = IUseCase<RefreshTokenInputDto, RefreshTokenOutputDto>;
