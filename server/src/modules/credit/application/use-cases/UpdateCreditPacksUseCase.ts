import { AppError } from '../../../../shared/errors/AppError';
import type { CreditPackConfig, CreditPackInput } from '../../domain/types/CreditConfigTypes';
import { CREDIT_MESSAGES } from '../constants/creditMessages';
import type {
  UpdateCreditPacksInputDto,
  UpdateCreditPacksOutputDto,
} from '../dtos/UpdateCreditPacksDto';
import type { ICreditConfigRepository } from '../ports/ICreditConfigRepository';
import type { IUpdateCreditPacksUseCase } from '../ports/IUpdateCreditPacksUseCase';

export class UpdateCreditPacksUseCase implements IUpdateCreditPacksUseCase {
  constructor(private readonly creditConfigRepository: ICreditConfigRepository) {}

  private normalizeCreditPacks(packs: readonly CreditPackInput[]): CreditPackConfig[] {
    const seenIds = new Set<string>();

    return packs.map((pack) => {
      const packId = pack.packId.trim();
      const name = pack.name.trim();
      const description = pack.description.trim();

      if (!packId) {
        throw AppError.badRequest('Credit packId is required');
      }
      if (seenIds.has(packId)) {
        throw AppError.badRequest(`Duplicate credit packId: ${packId}`);
      }
      seenIds.add(packId);

      if (!name) {
        throw AppError.badRequest(`Credit pack "${packId}" must have a name`);
      }
      if (!Number.isInteger(pack.credits) || pack.credits <= 0) {
        throw AppError.badRequest(`Credit pack "${packId}" credits must be a positive integer`);
      }
      if (!Number.isFinite(pack.priceINR) || pack.priceINR <= 0) {
        throw AppError.badRequest(`Credit pack "${packId}" priceINR must be greater than 0`);
      }

      return {
        packId,
        name,
        credits: pack.credits,
        priceINR: pack.priceINR,
        description,
        isActive: pack.isActive ?? true,
      };
    });
  }

  async execute(input: UpdateCreditPacksInputDto): Promise<UpdateCreditPacksOutputDto> {
    const normalizedPacks = this.normalizeCreditPacks(input.creditPacks);

    const config = await this.creditConfigRepository.getConfig();
    if (!config) {
      throw AppError.notFound(CREDIT_MESSAGES.CONFIG_NOT_FOUND);
    }

    config.update({ creditPacks: normalizedPacks });
    const updated = await this.creditConfigRepository.save(config);

    return { config: updated };
  }
}
