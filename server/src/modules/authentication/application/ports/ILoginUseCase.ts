import type { IUseCase } from '../../../../shared/application/IUseCase';
import type { LoginInputDto, LoginOutputDto } from '../dtos/LoginInputDto';

export type ILoginUseCase = IUseCase<LoginInputDto, LoginOutputDto>;
