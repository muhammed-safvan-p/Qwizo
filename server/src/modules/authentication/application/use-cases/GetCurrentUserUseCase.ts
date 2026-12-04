import type { IGetCurrentUserUseCase } from '../ports/IGetCurrentUserUseCase';
import type { IUserRepository } from '../ports/IUserRepository';
import type { GetCurrentUserInputDto, GetCurrentUserOutputDto } from '../dtos/GetCurrentUserDto';
import { AppError } from '../../../../shared/errors/AppError';
import { COMMON_MESSAGES } from '../../../../shared/constants/messages';

export class GetCurrentUserUseCase implements IGetCurrentUserUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(input: GetCurrentUserInputDto): Promise<GetCurrentUserOutputDto> {
    if (!input.userId) {
      throw AppError.unauthorized(COMMON_MESSAGES.UNAUTHORIZED);
    }

    const user = await this.userRepository.findById(input.userId);
    if (!user) {
      throw AppError.notFound(COMMON_MESSAGES.USER_NOT_FOUND);
    }

    return { user };
  }
}
