import type {
  CreditTransactionStatus,
  CreditTransactionType,
} from '../types/CreditTransactionTypes';

export interface CreditTransactionProps {
  id: string;
  userId: string;
  paymentOrderId: string | null;
  activityKey: string | null;
  amount: number;
  status: CreditTransactionStatus;
  type: CreditTransactionType;
  description: string;
  balanceAfter: number | null;
  createdBy: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateCreditTransactionParams {
  id: string;
  userId: string;
  paymentOrderId?: string | null;
  activityKey?: string | null;
  amount: number;
  status: CreditTransactionStatus;
  type: CreditTransactionType;
  description: string;
  balanceAfter?: number | null;
  createdBy?: string | null;
}

export class CreditTransaction {
  private constructor(private readonly props: CreditTransactionProps) {}

  static create(props: CreditTransactionProps): CreditTransaction {
    return new CreditTransaction({
      ...props,
      description: props.description.trim(),
    });
  }

  static createNew(params: CreateCreditTransactionParams): CreditTransaction {
    const now = new Date();

    return new CreditTransaction({
      id: params.id,
      userId: params.userId,
      paymentOrderId: params.paymentOrderId ?? null,
      activityKey: params.activityKey ?? null,
      amount: params.amount,
      status: params.status,
      type: params.type,
      description: params.description.trim(),
      balanceAfter: params.balanceAfter ?? null,
      createdBy: params.createdBy ?? null,
      createdAt: now,
      updatedAt: now,
    });
  }

  get id(): string {
    return this.props.id;
  }

  get userId(): string {
    return this.props.userId;
  }

  get paymentOrderId(): string | null {
    return this.props.paymentOrderId;
  }

  get activityKey(): string | null {
    return this.props.activityKey;
  }

  get amount(): number {
    return this.props.amount;
  }

  get status(): CreditTransactionStatus {
    return this.props.status;
  }

  get type(): CreditTransactionType {
    return this.props.type;
  }

  get description(): string {
    return this.props.description;
  }

  get balanceAfter(): number | null {
    return this.props.balanceAfter;
  }

  get createdBy(): string | null {
    return this.props.createdBy;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }

  markCompleted(balanceAfter: number, description?: string): void {
    if (this.props.status !== 'pending') {
      return;
    }

    this.props.status = 'completed';
    this.props.balanceAfter = balanceAfter;

    if (description !== undefined) {
      this.props.description = description.trim();
    }

    this.props.updatedAt = new Date();
  }

  markFailed(description: string): void {
    if (this.props.status !== 'pending') {
      return;
    }

    this.props.status = 'failed';
    this.props.description = description.trim();
    this.props.updatedAt = new Date();
  }
}
