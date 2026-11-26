import type { IUserProfileRepository } from '../ports/IUserProfileRepository.js';
import type {
  UpdateUserProfileInputDto,
  UpdateUserProfileOutputDto,
} from '../dtos/UpdateUserProfileDto.js';
import { AppError } from '../../../../shared/errors/AppError.js';

export class UpdateUserProfileUseCase {
  constructor(private readonly userProfileRepository: IUserProfileRepository) {}

  async execute(input: UpdateUserProfileInputDto): Promise<UpdateUserProfileOutputDto> {
    const user = await this.userProfileRepository.findById(input.userId);
    if (!user) {
      throw AppError.notFound('User not found');
    }

    user.updateProfile({
      name: input.fullName,
      avatarUrl: input.avatarUrl,
    });

    await this.userProfileRepository.update(user);

    return { user };
  }
}
