import type { CreditConfigResponseDto } from '../../application/dtos/CreditConfigResponseDto';
import type { CreditConfig } from '../../domain/entities/CreditConfig';

export class CreditConfigMapper {
  static toResponse(config: CreditConfig): CreditConfigResponseDto {
    return {
      id: config.id,
      signupBonusCredits: config.signupBonusCredits,
      creditPacks: config.creditPacks,
      creditRules: config.creditRules,
      updatedAt: config.updatedAt.toISOString(),
    };
  }

  static toResponseList(configs: CreditConfig[]): CreditConfigResponseDto[] {
    return configs.map((config) => CreditConfigMapper.toResponse(config));
  }
}
