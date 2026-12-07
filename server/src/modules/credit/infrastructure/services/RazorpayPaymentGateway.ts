import { createHmac, timingSafeEqual } from 'node:crypto';
import { AppError } from '../../../../shared/errors/AppError';
import { CREDIT_MESSAGES } from '../../application/constants/creditMessages';
import type {
  CreateGatewayOrderInput,
  CreateGatewayOrderResult,
  IPaymentGateway,
  VerifyCheckoutSignatureInput,
} from '../../application/ports/IPaymentGateway';

interface RazorpayOrderApiResponse {
  id: string;
  amount: number;
  currency: string;
  error?: {
    description?: string;
  };
}

export interface RazorpayPaymentGatewayConfig {
  keyId?: string;
  keySecret?: string;
  webhookSecret?: string;
}

function constantTimeHexCompare(expectedHex: string, actualHex: string): boolean {
  const expectedBuffer = Buffer.from(expectedHex, 'utf8');
  const actualBuffer = Buffer.from(actualHex, 'utf8');

  if (expectedBuffer.length !== actualBuffer.length) {
    return false;
  }

  return timingSafeEqual(expectedBuffer, actualBuffer);
}

export class RazorpayPaymentGateway implements IPaymentGateway {
  private readonly keyId: string;
  private readonly keySecret: string;
  private readonly webhookSecret: string;

  constructor(config: RazorpayPaymentGatewayConfig = {}) {
    this.keyId = (config.keyId ?? process.env.RAZORPAY_KEY_ID ?? '').trim();
    this.keySecret = (config.keySecret ?? process.env.RAZORPAY_KEY_SECRET ?? '').trim();
    this.webhookSecret = (config.webhookSecret ?? process.env.RAZORPAY_WEBHOOK_SECRET ?? '').trim();
  }

  getKeyId(): string {
    if (!this.keyId) {
      throw AppError.internal(CREDIT_MESSAGES.RAZORPAY_KEY_ID_MISSING);
    }

    return this.keyId;
  }

  async createOrder(input: CreateGatewayOrderInput): Promise<CreateGatewayOrderResult> {
    if (!this.keyId || !this.keySecret) {
      throw AppError.internal(CREDIT_MESSAGES.RAZORPAY_CREDENTIALS_MISSING);
    }

    const authHeader = Buffer.from(`${this.keyId}:${this.keySecret}`).toString('base64');

    const response = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${authHeader}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: input.amountPaise,
        currency: input.currency,
        receipt: input.receipt,
        ...(input.notes ? { notes: input.notes } : {}),
      }),
      signal: AbortSignal.timeout(10_000),
    });

    const data = (await response.json()) as RazorpayOrderApiResponse;

    if (!response.ok || !data.id) {
      const reason = data.error?.description ?? CREDIT_MESSAGES.RAZORPAY_ORDER_CREATE_FAILED;
      throw AppError.internal(reason);
    }

    return {
      razorpayOrderId: data.id,
      amountPaise: data.amount,
      currency: data.currency,
    };
  }

  verifyCheckoutSignature(input: VerifyCheckoutSignatureInput): boolean {
    if (!this.keySecret || !input.razorpaySignature) {
      return false;
    }

    const payload = `${input.razorpayOrderId}|${input.razorpayPaymentId}`;
    const expectedSignature = createHmac('sha256', this.keySecret).update(payload).digest('hex');

    return constantTimeHexCompare(expectedSignature, input.razorpaySignature.trim());
  }

  verifyWebhookSignature(rawBody: Buffer | string, signature: string): boolean {
    if (!this.webhookSecret || !signature) {
      return false;
    }

    const expectedSignature = createHmac('sha256', this.webhookSecret)
      .update(rawBody)
      .digest('hex');

    return constantTimeHexCompare(expectedSignature, signature.trim());
  }
}
