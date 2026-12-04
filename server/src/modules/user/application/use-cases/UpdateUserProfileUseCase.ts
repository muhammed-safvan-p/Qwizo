import type { IUpdateUserProfileUseCase } from '../ports/IUpdateUserProfileUseCase';
import type { IUserProfileRepository } from '../ports/IUserProfileRepository';
import type {
  UpdateUserProfileInputDto,
  UpdateUserProfileOutputDto,
} from '../dtos/UpdateUserProfileDto';
import { AppError } from '../../../../shared/errors/AppError';
import { COMMON_MESSAGES } from '../../../../shared/constants/messages';

export class UpdateUserProfileUseCase implements IUpdateUserProfileUseCase {
  constructor(private readonly userProfileRepository: IUserProfileRepository) {}

  async execute(input: UpdateUserProfileInputDto): Promise<UpdateUserProfileOutputDto> {
    const user = await this.userProfileRepository.findById(input.userId);
    if (!user) {
      throw AppError.notFound(COMMON_MESSAGES.USER_NOT_FOUND);
    }

    user.updateProfile({
      name: input.fullName,
      avatarUrl: input.avatarUrl,
    });

    await this.userProfileRepository.update(user);

    return { user };
  }
}
