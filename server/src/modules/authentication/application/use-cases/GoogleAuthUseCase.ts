import { User } from '../../domain/entities/User';

import type { IGoogleAuthUseCase } from '../ports/IGoogleAuthUseCase';
import type { IUserRepository } from '../ports/IUserRepository';
import type { IGoogleAuthService } from '../ports/IGoogleAuthService';
import type { IIdGenerator } from '../ports/IIdGenerator';
import type { IJwtTokenGenerator } from '../ports/IJwtTokenGenerator';
import type { ISignupBonusService } from '../ports/ISignupBonusService';
import type { GoogleAuthInputDto, GoogleAuthOutputDto } from '../dtos/GoogleAuthDto';

import { AppError } from '../../../../shared/errors/AppError';
import { AUTH_MESSAGES } from '../constants/authMessages';

export class GoogleAuthUseCase implements IGoogleAuthUseCase {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly googleAuthService: IGoogleAuthService,
    private readonly idGenerator: IIdGenerator,
    private readonly jwtTokenGenerator: IJwtTokenGenerator,
    private readonly signupBonusService: ISignupBonusService,
  ) {}

  async execute(input: GoogleAuthInputDto): Promise<GoogleAuthOutputDto> {
    const profile = await this.googleAuthService.verifyAuthCode(input.code);

    if (!profile.emailVerified) {
      throw AppError.unauthorized(AUTH_MESSAGES.GOOGLE_EMAIL_NOT_VERIFIED);
    }

    let user = await this.userRepository.findByEmail(profile.email);

    if (!user) {
      user = User.createNew({
        id: this.idGenerator.generate(),
        name: profile.name,
        email: profile.email,
        passwordHash: null,
        avatarUrl: profile.avatarUrl,
        authProvider: 'google',
      });
      await this.userRepository.save(user);

      const updatedCredits = await this.signupBonusService.grantForNewUser(user.id);
      if (updatedCredits) {
        user.applyCredits(updatedCredits);
      }
    } else {
      if (user.isSuspended) {
        throw AppError.forbidden(AUTH_MESSAGES.ACCOUNT_SUSPENDED);
      }

      if (!user.avatarUrl && profile.avatarUrl) {
        user.updateProfile({ avatarUrl: profile.avatarUrl });
        await this.userRepository.update(user);
      }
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
      message: AUTH_MESSAGES.GOOGLE_AUTH_SUCCESS,
    };
  }
}
