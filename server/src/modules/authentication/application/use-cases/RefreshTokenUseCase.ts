import type { IJwtTokenGenerator } from '../ports/IJwtTokenGenerator.js';
import type { IUserRepository } from '../ports/IUserRepository.js';
import type { RefreshTokenInputDto, RefreshTokenOutputDto } from '../dtos/RefreshTokenDto.js';
import { AppError } from '../../../../shared/errors/AppError.js';

export class RefreshTokenUseCase {
  constructor(
    private readonly jwtTokenGenerator: IJwtTokenGenerator,
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(input: RefreshTokenInputDto): Promise<RefreshTokenOutputDto> {
    const payload = await this.jwtTokenGenerator.verifyRefreshToken(input.refreshToken);

    const user = await this.userRepository.findById(payload.userId);
    if (!user) {
      throw AppError.unauthorized('User no longer exists');
    }

    const tokenPayload = { userId: user.id, role: user.role };
    const [accessToken, refreshToken] = await Promise.all([
      this.jwtTokenGenerator.generateAccessToken(tokenPayload),
      this.jwtTokenGenerator.generateRefreshToken(tokenPayload),
    ]);

    return { accessToken, refreshToken };
  }
}
