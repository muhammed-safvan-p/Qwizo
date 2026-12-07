import type { CreditConfig } from '../../domain/entities/CreditConfig';

export interface ICreditConfigRepository {
  getConfig(): Promise<CreditConfig | null>;
  save(config: CreditConfig): Promise<CreditConfig>;
}
