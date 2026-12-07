import { CREDIT_MESSAGES } from '../../application/constants/creditMessages';
import type { ICreditConfigRepository } from '../../application/ports/ICreditConfigRepository';
import { CreditConfig } from '../../domain/entities/CreditConfig';
import { CreditConfigModel, type ICreditConfigDoc } from '../models/CreditConfig.model';

export class MongoCreditConfigRepository implements ICreditConfigRepository {
  private toEntity(doc: ICreditConfigDoc): CreditConfig {
    return CreditConfig.create({
      id: doc._id,
      signupBonusCredits: doc.signupBonusCredits,
      creditPacks: doc.creditPacks,
      creditRules: doc.creditRules ?? {},
      updatedAt: doc.updatedAt ?? new Date(),
    });
  }

  async getConfig(): Promise<CreditConfig | null> {
    const doc = await CreditConfigModel.findOne().sort({ updatedAt: -1 }).lean<ICreditConfigDoc>();
    if (!doc) return null;

    return this.toEntity(doc);
  }

  async save(config: CreditConfig): Promise<CreditConfig> {
    const doc = await CreditConfigModel.findByIdAndUpdate(
      config.id,
      {
        $set: {
          signupBonusCredits: config.signupBonusCredits,
          creditPacks: config.creditPacks,
          creditRules: config.creditRules,
        },
      },
      { upsert: true, new: true },
    ).lean<ICreditConfigDoc>();

    if (!doc) {
      throw new Error(CREDIT_MESSAGES.CONFIG_SAVE_FAILED);
    }

    return this.toEntity(doc);
  }
}
