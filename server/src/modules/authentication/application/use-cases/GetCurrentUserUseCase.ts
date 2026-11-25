import type { IUserRepository } from '../ports/IUserRepository.js';
import type { GetCurrentUserInputDto, GetCurrentUserOutputDto } from '../dtos/GetCurrentUserDto.js';
import { AppError } from '../../../../shared/errors/AppError.js';

export class GetCurrentUserUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(input: GetCurrentUserInputDto): Promise<GetCurrentUserOutputDto> {
    if (!input.userId) {
      throw AppError.unauthorized('User is not authenticated');
    }

    const user = await this.userRepository.findById(input.userId);
    if (!user) {
      throw AppError.notFound('User not found');
    }

    return { user };
  }
}
