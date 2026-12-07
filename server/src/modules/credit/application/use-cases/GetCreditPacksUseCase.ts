import { AppError } from '../../../../shared/errors/AppError';
import { CREDIT_MESSAGES } from '../constants/creditMessages';
import type { GetCreditPacksOutputDto } from '../dtos/GetCreditPacksDto';
import type { ICreditConfigRepository } from '../ports/ICreditConfigRepository';
import type { IGetCreditPacksUseCase } from '../ports/IGetCreditPacksUseCase';

export class GetCreditPacksUseCase implements IGetCreditPacksUseCase {
  constructor(private readonly creditConfigRepository: ICreditConfigRepository) {}

  async execute(): Promise<GetCreditPacksOutputDto> {
    const config = await this.creditConfigRepository.getConfig();
    if (!config) {
      throw AppError.notFound(CREDIT_MESSAGES.CONFIG_NOT_FOUND);
    }

    return {
      packs: config.getActivePacks(),
    };
  }
}
