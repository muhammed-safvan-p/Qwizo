import type { PaymentOrderStatus } from '../types/PaymentOrderTypes';

export interface PaymentOrderProps {
  id: string;
  userId: string;
  packId: string;
  credits: number;
  amountPaise: number;
  currency: string;
  receipt: string;
  razorpayOrderId: string;
  razorpayPaymentId: string | null;
  razorpaySignature: string | null;
  status: PaymentOrderStatus;
  failureReason: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreatePaymentOrderParams {
  id: string;
  userId: string;
  packId: string;
  credits: number;
  amountPaise: number;
  currency?: string;
  receipt: string;
  razorpayOrderId: string;
}

export class PaymentOrder {
  private constructor(private readonly props: PaymentOrderProps) {}

  static create(props: PaymentOrderProps): PaymentOrder {
    return new PaymentOrder({
      ...props,
      packId: props.packId.trim(),
      currency: props.currency.trim().toUpperCase(),
      receipt: props.receipt.trim(),
      razorpayOrderId: props.razorpayOrderId.trim(),
    });
  }

  static createNew(params: CreatePaymentOrderParams): PaymentOrder {
    const now = new Date();

    return new PaymentOrder({
      id: params.id,
      userId: params.userId,
      packId: params.packId.trim(),
      credits: params.credits,
      amountPaise: params.amountPaise,
      currency: (params.currency ?? 'INR').trim().toUpperCase(),
      receipt: params.receipt.trim(),
      razorpayOrderId: params.razorpayOrderId.trim(),
      razorpayPaymentId: null,
      razorpaySignature: null,
      status: 'created',
      failureReason: null,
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

  get packId(): string {
    return this.props.packId;
  }

  get credits(): number {
    return this.props.credits;
  }

  get amountPaise(): number {
    return this.props.amountPaise;
  }

  get currency(): string {
    return this.props.currency;
  }

  get receipt(): string {
    return this.props.receipt;
  }

  get razorpayOrderId(): string {
    return this.props.razorpayOrderId;
  }

  get razorpayPaymentId(): string | null {
    return this.props.razorpayPaymentId;
  }

  get razorpaySignature(): string | null {
    return this.props.razorpaySignature;
  }

  get status(): PaymentOrderStatus {
    return this.props.status;
  }

  get failureReason(): string | null {
    return this.props.failureReason;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }

  markCaptured(paymentId: string, signature: string | null = null): void {
    if (this.props.status !== 'created') {
      return;
    }

    this.props.status = 'captured';
    this.props.razorpayPaymentId = paymentId.trim();
    this.props.razorpaySignature = signature ? signature.trim() : null;
    this.props.failureReason = null;
    this.props.updatedAt = new Date();
  }

  markFailed(reason: string): void {
    if (this.props.status !== 'created') {
      return;
    }

    this.props.status = 'failed';
    this.props.failureReason = reason.trim();
    this.props.updatedAt = new Date();
  }

  markRefunded(): void {
    if (this.props.status !== 'captured') {
      return;
    }

    this.props.status = 'refunded';
    this.props.updatedAt = new Date();
  }
}
