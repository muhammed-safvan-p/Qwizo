import type { CreditPackConfig, CreditPackInput, CreditRules } from '../types/CreditConfigTypes';

export interface CreditConfigProps {
  id: string;
  signupBonusCredits: number;
  creditPacks: CreditPackInput[];
  creditRules: CreditRules;
  updatedAt: Date;
}

export interface UpdateCreditConfigParams {
  signupBonusCredits?: number;
  creditPacks?: CreditPackInput[];
  creditRules?: CreditRules;
}

interface InternalCreditConfigProps {
  id: string;
  signupBonusCredits: number;
  creditPacks: CreditPackConfig[];
  creditRules: CreditRules;
  updatedAt: Date;
}

function toCreditPackConfigs(packs: readonly CreditPackInput[]): CreditPackConfig[] {
  return packs.map((pack) => ({
    packId: pack.packId.trim(),
    name: pack.name.trim(),
    credits: pack.credits,
    priceINR: pack.priceINR,
    description: pack.description.trim(),
    isActive: pack.isActive ?? true,
  }));
}

export class CreditConfig {
  private constructor(private readonly props: InternalCreditConfigProps) {}

  static create(props: CreditConfigProps): CreditConfig {
    return new CreditConfig({
      id: props.id,
      signupBonusCredits: props.signupBonusCredits,
      creditPacks: toCreditPackConfigs(props.creditPacks),
      creditRules: { ...props.creditRules },
      updatedAt: props.updatedAt,
    });
  }

  static createNew(params: Omit<CreditConfigProps, 'updatedAt'>): CreditConfig {
    return new CreditConfig({
      id: params.id,
      signupBonusCredits: params.signupBonusCredits,
      creditPacks: toCreditPackConfigs(params.creditPacks),
      creditRules: { ...params.creditRules },
      updatedAt: new Date(),
    });
  }

  get id(): string {
    return this.props.id;
  }

  get signupBonusCredits(): number {
    return this.props.signupBonusCredits;
  }

  get creditPacks(): CreditPackConfig[] {
    return this.props.creditPacks.map((pack) => ({ ...pack }));
  }

  get creditRules(): CreditRules {
    return { ...this.props.creditRules };
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }

  getActivePacks(): CreditPackConfig[] {
    return this.props.creditPacks.filter((pack) => pack.isActive).map((pack) => ({ ...pack }));
  }

  findActivePack(packId: string): CreditPackConfig | undefined {
    const pack = this.props.creditPacks.find((item) => item.packId === packId && item.isActive);
    return pack ? { ...pack } : undefined;
  }

  getRuleCost(activityKey: string): number | undefined {
    return this.props.creditRules[activityKey];
  }

  update(params: UpdateCreditConfigParams): void {
    if (params.signupBonusCredits !== undefined) {
      this.props.signupBonusCredits = params.signupBonusCredits;
    }

    if (params.creditPacks !== undefined) {
      this.props.creditPacks = toCreditPackConfigs(params.creditPacks);
    }

    if (params.creditRules !== undefined) {
      this.props.creditRules = { ...params.creditRules };
    }

    this.props.updatedAt = new Date();
  }
}
