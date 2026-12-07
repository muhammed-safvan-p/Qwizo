import { AppError } from '../../../../shared/errors/AppError';
import { CREDIT_MESSAGES } from '../constants/creditMessages';
import type {
  HandleRazorpayWebhookInputDto,
  HandleRazorpayWebhookOutputDto,
} from '../dtos/HandleRazorpayWebhookDto';
import type { IFulfillPaymentOrderUseCase } from '../ports/IFulfillPaymentOrderUseCase';
import type { IHandleRazorpayWebhookUseCase } from '../ports/IHandleRazorpayWebhookUseCase';
import type { IPaymentGateway } from '../ports/IPaymentGateway';
import type { IPaymentOrderRepository } from '../ports/IPaymentOrderRepository';

interface RazorpayWebhookPayload {
  event?: string;
  payload?: {
    payment?: {
      entity?: {
        id?: string;
        order_id?: string;
        error_description?: string;
        error_reason?: string;
      };
    };
  };
}

export class HandleRazorpayWebhookUseCase implements IHandleRazorpayWebhookUseCase {
  constructor(
    private readonly paymentGateway: IPaymentGateway,
    private readonly paymentOrderRepository: IPaymentOrderRepository,
    private readonly fulfillPaymentOrderUseCase: IFulfillPaymentOrderUseCase,
  ) {}

  async execute(input: HandleRazorpayWebhookInputDto): Promise<HandleRazorpayWebhookOutputDto> {
    const isSignatureValid = this.paymentGateway.verifyWebhookSignature(
      input.rawBody,
      input.signature,
    );

    if (!isSignatureValid) {
      throw AppError.unauthorized(CREDIT_MESSAGES.INVALID_WEBHOOK_SIGNATURE);
    }

    const bodyText = Buffer.isBuffer(input.rawBody)
      ? input.rawBody.toString('utf8')
      : input.rawBody;
    let parsed: RazorpayWebhookPayload;
    try {
      parsed = JSON.parse(bodyText) as RazorpayWebhookPayload;
    } catch {
      throw AppError.badRequest(CREDIT_MESSAGES.INVALID_WEBHOOK_PAYLOAD);
    }

    const event = parsed.event ?? 'unknown';
    const paymentEntity = parsed.payload?.payment?.entity;
    const razorpayOrderId = paymentEntity?.order_id ?? null;
    const razorpayPaymentId = paymentEntity?.id ?? null;

    if (event === 'payment.captured' && razorpayOrderId && razorpayPaymentId) {
      await this.fulfillPaymentOrderUseCase.execute({
        razorpayOrderId,
        razorpayPaymentId,
        razorpaySignature: null,
      });

      return {
        event,
        processed: true,
        razorpayOrderId,
      };
    }

    if (event === 'payment.failed' && razorpayOrderId) {
      const failureReason =
        paymentEntity?.error_description ??
        paymentEntity?.error_reason ??
        CREDIT_MESSAGES.PAYMENT_FAILED_DEFAULT;

      await this.paymentOrderRepository.markFailedIfCreated({
        razorpayOrderId,
        failureReason,
      });

      return {
        event,
        processed: true,
        razorpayOrderId,
      };
    }

    return {
      event,
      processed: false,
      razorpayOrderId,
    };
  }
}
