import type { IUserProfileRepository } from '../ports/IUserProfileRepository.js';
import type { GetUserProfileInputDto, GetUserProfileOutputDto } from '../dtos/GetUserProfileDto.js';
import { AppError } from '../../../../shared/errors/AppError.js';

export class GetUserProfileUseCase {
  constructor(private readonly userProfileRepository: IUserProfileRepository) {}

  async execute(input: GetUserProfileInputDto): Promise<GetUserProfileOutputDto> {
    if (!input.userId) {
      throw AppError.unauthorized('User is not authenticated');
    }

    const user = await this.userProfileRepository.findById(input.userId);
    if (!user) {
      throw AppError.notFound('User not found');
    }

    return { user };
  }
}
