import type { IRefreshTokenUseCase } from '../ports/IRefreshTokenUseCase';
import type { IJwtTokenGenerator } from '../ports/IJwtTokenGenerator';
import type { IUserRepository } from '../ports/IUserRepository';
import type { RefreshTokenInputDto, RefreshTokenOutputDto } from '../dtos/RefreshTokenDto';
import { AppError } from '../../../../shared/errors/AppError';
import { AUTH_MESSAGES } from '../constants/authMessages';

export class RefreshTokenUseCase implements IRefreshTokenUseCase {
  constructor(
    private readonly jwtTokenGenerator: IJwtTokenGenerator,
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(input: RefreshTokenInputDto): Promise<RefreshTokenOutputDto> {
    const payload = await this.jwtTokenGenerator.verifyRefreshToken(input.refreshToken);

    const user = await this.userRepository.findById(payload.userId);
    if (!user) {
      throw AppError.unauthorized(AUTH_MESSAGES.USER_NO_LONGER_EXISTS);
    }

    const tokenPayload = { userId: user.id, role: user.role };
    const [accessToken, refreshToken] = await Promise.all([
      this.jwtTokenGenerator.generateAccessToken(tokenPayload),
      this.jwtTokenGenerator.generateRefreshToken(tokenPayload),
    ]);

    return { accessToken, refreshToken };
  }
}
