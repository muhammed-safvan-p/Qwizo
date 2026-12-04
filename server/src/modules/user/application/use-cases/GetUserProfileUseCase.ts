import type { IGetUserProfileUseCase } from '../ports/IGetUserProfileUseCase';
import type { IUserProfileRepository } from '../ports/IUserProfileRepository';
import type { GetUserProfileInputDto, GetUserProfileOutputDto } from '../dtos/GetUserProfileDto';
import { AppError } from '../../../../shared/errors/AppError';
import { COMMON_MESSAGES } from '../../../../shared/constants/messages';

export class GetUserProfileUseCase implements IGetUserProfileUseCase {
  constructor(private readonly userProfileRepository: IUserProfileRepository) {}

  async execute(input: GetUserProfileInputDto): Promise<GetUserProfileOutputDto> {
    if (!input.userId) {
      throw AppError.unauthorized(COMMON_MESSAGES.UNAUTHORIZED);
    }

    const user = await this.userProfileRepository.findById(input.userId);
    if (!user) {
      throw AppError.notFound(COMMON_MESSAGES.USER_NOT_FOUND);
    }

    return { user };
  }
}
