import { AppError } from '../../../../shared/errors/AppError';
import type { CreditRules } from '../../domain/types/CreditConfigTypes';
import { CREDIT_MESSAGES } from '../constants/creditMessages';
import type {
  UpdateCreditRulesInputDto,
  UpdateCreditRulesOutputDto,
} from '../dtos/UpdateCreditRulesDto';
import type { ICreditConfigRepository } from '../ports/ICreditConfigRepository';
import type { IUpdateCreditRulesUseCase } from '../ports/IUpdateCreditRulesUseCase';

export class UpdateCreditRulesUseCase implements IUpdateCreditRulesUseCase {
  constructor(private readonly creditConfigRepository: ICreditConfigRepository) {}

  private normalizeCreditRules(rules: CreditRules): CreditRules {
    const normalized: CreditRules = {};

    for (const [rawKey, cost] of Object.entries(rules)) {
      const key = rawKey.trim();
      if (!key) {
        throw AppError.badRequest('Credit rule activity key cannot be empty');
      }
      if (!Number.isInteger(cost) || cost < 0) {
        throw AppError.badRequest(`Credit rule "${key}" cost must be a non-negative integer`);
      }
      normalized[key] = cost;
    }

    return normalized;
  }

  async execute(input: UpdateCreditRulesInputDto): Promise<UpdateCreditRulesOutputDto> {
    const normalizedRules = this.normalizeCreditRules(input.creditRules);

    const config = await this.creditConfigRepository.getConfig();
    if (!config) {
      throw AppError.notFound(CREDIT_MESSAGES.CONFIG_NOT_FOUND);
    }

    config.update({ creditRules: normalizedRules });
    const updated = await this.creditConfigRepository.save(config);

    return { config: updated };
  }
}
