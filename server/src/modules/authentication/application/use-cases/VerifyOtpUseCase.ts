import { User } from '../../domain/entities/User';

import type { IPendingRegistrationRepository } from '../ports/IPendingRegistrationRepository';
import type { IUserRepository } from '../ports/IUserRepository';
import type { IOTPHasher } from '../ports/IOTPHasher';
import type { IIdGenerator } from '../ports/IIdGenerator';
import type { IJwtTokenGenerator } from '../ports/IJwtTokenGenerator';
import type { ISignupBonusService } from '../ports/ISignupBonusService';
import type { InitiateVerifyOtpInput, IntiateVerifyOtpOutput } from '../dtos/InitiateVerifyOtpDto';

import { AppError } from '../../../../shared/errors/AppError';
import { AUTH_MESSAGES } from '../constants/authMessages';

export class VerifyOtpUseCase {
  constructor(
    private readonly pendingRegistrationRepo: IPendingRegistrationRepository,
    private readonly otpHasher: IOTPHasher,
    private readonly idGenerator: IIdGenerator,
    private readonly userRepository: IUserRepository,
    private readonly jwtTokenGenerator: IJwtTokenGenerator,
    private readonly signupBonusService: ISignupBonusService,
  ) {}

  async execute(input: InitiateVerifyOtpInput): Promise<IntiateVerifyOtpOutput> {
    const email = input.email.toLowerCase().trim();
    const otp = input.otp.trim();

    const pendingReg = await this.pendingRegistrationRepo.findByEmail(email);
    if (!pendingReg) {
      throw AppError.notFound(AUTH_MESSAGES.REGISTRATION_NOT_FOUND);
    }

    if (pendingReg.isOtpExpired()) {
      await this.pendingRegistrationRepo.deleteByEmail(email);
      throw AppError.badRequest(AUTH_MESSAGES.OTP_EXPIRED);
    }

    if (pendingReg.isMaxAttemptsExceeded()) {
      await this.pendingRegistrationRepo.deleteByEmail(email);
      throw AppError.badRequest(AUTH_MESSAGES.OTP_MAX_ATTEMPTS);
    }

    const isOtpValid = this.otpHasher.compare(otp, pendingReg.otpHash);
    if (!isOtpValid) {
      pendingReg.incrementAttempts();
      await this.pendingRegistrationRepo.update(pendingReg);

      if (pendingReg.isMaxAttemptsExceeded()) {
        throw AppError.badRequest(AUTH_MESSAGES.OTP_MAX_ATTEMPTS_RETRY);
      }

      throw AppError.unauthorized(AUTH_MESSAGES.INVALID_OTP);
    }

    // valid
    const user = User.createNew({
      id: this.idGenerator.generate(),
      name: pendingReg.name,
      email: pendingReg.email,
      passwordHash: pendingReg.passwordHash,
      role: 'USER',
      authProvider: 'local',
    });
    await this.userRepository.save(user);
    await this.pendingRegistrationRepo.deleteByEmail(email);

    const updatedCredits = await this.signupBonusService.grantForNewUser(user.id);
    if (updatedCredits) {
      user.applyCredits(updatedCredits);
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
      accessToken,
      refreshToken,
      user,
      message: AUTH_MESSAGES.ACCOUNT_VERIFIED,
    };
  }
}
