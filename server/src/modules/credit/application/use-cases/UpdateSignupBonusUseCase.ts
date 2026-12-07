import { AppError } from '../../../../shared/errors/AppError';
import { CREDIT_MESSAGES } from '../constants/creditMessages';
import type {
  UpdateSignupBonusInputDto,
  UpdateSignupBonusOutputDto,
} from '../dtos/UpdateSignupBonusDto';
import type { ICreditConfigRepository } from '../ports/ICreditConfigRepository';
import type { IUpdateSignupBonusUseCase } from '../ports/IUpdateSignupBonusUseCase';

export class UpdateSignupBonusUseCase implements IUpdateSignupBonusUseCase {
  constructor(private readonly creditConfigRepository: ICreditConfigRepository) {}

  async execute(input: UpdateSignupBonusInputDto): Promise<UpdateSignupBonusOutputDto> {
    if (!Number.isInteger(input.signupBonusCredits) || input.signupBonusCredits < 0) {
      throw AppError.badRequest('Signup bonus credits must be a non-negative integer');
    }

    const config = await this.creditConfigRepository.getConfig();
    if (!config) {
      throw AppError.notFound(CREDIT_MESSAGES.CONFIG_NOT_FOUND);
    }

    config.update({ signupBonusCredits: input.signupBonusCredits });
    const updated = await this.creditConfigRepository.save(config);

    return { config: updated };
  }
}
