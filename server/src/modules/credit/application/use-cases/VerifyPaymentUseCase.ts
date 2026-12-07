import { AppError } from '../../../../shared/errors/AppError';
import { CREDIT_MESSAGES } from '../constants/creditMessages';
import type { VerifyPaymentInputDto, VerifyPaymentOutputDto } from '../dtos/VerifyPaymentDto';
import type { IFulfillPaymentOrderUseCase } from '../ports/IFulfillPaymentOrderUseCase';
import type { IPaymentGateway } from '../ports/IPaymentGateway';
import type { IPaymentOrderRepository } from '../ports/IPaymentOrderRepository';
import type { IVerifyPaymentUseCase } from '../ports/IVerifyPaymentUseCase';

export class VerifyPaymentUseCase implements IVerifyPaymentUseCase {
  constructor(
    private readonly paymentOrderRepository: IPaymentOrderRepository,
    private readonly paymentGateway: IPaymentGateway,
    private readonly fulfillPaymentOrderUseCase: IFulfillPaymentOrderUseCase,
  ) {}

  async execute(input: VerifyPaymentInputDto): Promise<VerifyPaymentOutputDto> {
    const existingOrder = await this.paymentOrderRepository.findByRazorpayOrderId(
      input.razorpayOrderId,
    );

    if (!existingOrder || existingOrder.userId !== input.userId) {
      throw AppError.notFound(CREDIT_MESSAGES.PAYMENT_ORDER_NOT_FOUND);
    }

    const isSignatureValid = this.paymentGateway.verifyCheckoutSignature({
      razorpayOrderId: input.razorpayOrderId,
      razorpayPaymentId: input.razorpayPaymentId,
      razorpaySignature: input.razorpaySignature,
    });

    if (!isSignatureValid) {
      throw AppError.badRequest(CREDIT_MESSAGES.INVALID_PAYMENT_SIGNATURE);
    }

    const fulfillment = await this.fulfillPaymentOrderUseCase.execute({
      razorpayOrderId: input.razorpayOrderId,
      razorpayPaymentId: input.razorpayPaymentId,
      razorpaySignature: input.razorpaySignature,
    });

    return {
      orderId: fulfillment.order.id,
      status: fulfillment.order.status,
      creditsAdded: fulfillment.order.credits,
      balance: fulfillment.wallet?.balance ?? null,
      alreadyCaptured: fulfillment.alreadyCaptured,
    };
  }
}
