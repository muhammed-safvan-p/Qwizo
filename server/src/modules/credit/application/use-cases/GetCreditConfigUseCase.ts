import { AppError } from '../../../../shared/errors/AppError';
import { CREDIT_MESSAGES } from '../constants/creditMessages';
import type { GetCreditConfigOutputDto } from '../dtos/GetCreditConfigDto';
import type { ICreditConfigRepository } from '../ports/ICreditConfigRepository';
import type { IGetCreditConfigUseCase } from '../ports/IGetCreditConfigUseCase';

export class GetCreditConfigUseCase implements IGetCreditConfigUseCase {
  constructor(private readonly creditConfigRepository: ICreditConfigRepository) {}

  async execute(): Promise<GetCreditConfigOutputDto> {
    const config = await this.creditConfigRepository.getConfig();
    if (!config) {
      throw AppError.notFound(CREDIT_MESSAGES.CONFIG_NOT_FOUND);
    }

    return { config };
  }
}
