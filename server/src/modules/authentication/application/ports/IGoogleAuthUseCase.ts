import type { IUseCase } from '../../../../shared/application/IUseCase';
import type { GoogleAuthInputDto, GoogleAuthOutputDto } from '../dtos/GoogleAuthDto';

export type IGoogleAuthUseCase = IUseCase<GoogleAuthInputDto, GoogleAuthOutputDto>;
