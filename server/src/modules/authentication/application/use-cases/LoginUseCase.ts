import { User } from '../../domain/entities/User';

import type { ILoginUseCase } from '../ports/ILoginUseCase';
import type { IUserRepository } from '../ports/IUserRepository';
import type { IPasswordHasher } from '../../application/ports/IPasswordHasher';
import type { IJwtTokenGenerator } from '../ports/IJwtTokenGenerator';
import type { LoginInputDto, LoginOutputDto } from '../dtos/LoginInputDto';

import { AppError } from '../../../../shared/errors/AppError';
import { COMMON_MESSAGES } from '../../../../shared/constants/messages';
import { AUTH_MESSAGES } from '../constants/authMessages';

export class LoginUseCase implements ILoginUseCase {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly passwordHasher: IPasswordHasher,
    private readonly jwtTokenGenerator: IJwtTokenGenerator,
  ) {}

  async execute(input: LoginInputDto): Promise<LoginOutputDto> {
    const user = await this.userRepository.findByEmail(input.email);
    if (!user) {
      throw AppError.notFound(COMMON_MESSAGES.USER_NOT_FOUND);
    }

    if (!user.passwordHash) {
      throw AppError.unauthorized(AUTH_MESSAGES.INVALID_CREDENTIALS);
    }

    if (user.isSuspended) {
      throw AppError.forbidden(COMMON_MESSAGES.ACCOUNT_SUSPENDED);
    }

    const isMatch = await this.passwordHasher.compare(input.password, user.passwordHash);
    if (!isMatch) {
      throw AppError.unauthorized(AUTH_MESSAGES.INVALID_CREDENTIALS);
    }

    const accessToken = await this.jwtTokenGenerator.generateAccessToken({
      userId: user.id,
      role: user.role,
    });
    const refreshToken = await this.jwtTokenGenerator.generateRefreshToken({
      userId: user.id,
      role: user.role,
    });

    return {
      user,
      accessToken,
      refreshToken,
      message: AUTH_MESSAGES.LOGIN_SUCCESS,
    };
  }
}
