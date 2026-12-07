import { AppError } from '../../../../shared/errors/AppError';
import { CreditTransaction } from '../../domain/entities/CreditTransaction';
import { CREDIT_MESSAGES } from '../constants/creditMessages';
import type {
  FulfillPaymentOrderInputDto,
  FulfillPaymentOrderOutputDto,
} from '../dtos/FulfillPaymentOrderDto';
import type { ICreditTransactionRepository } from '../ports/ICreditTransactionRepository';
import type { ICreditWalletRepository } from '../ports/ICreditWalletRepository';
import type { IFulfillPaymentOrderUseCase } from '../ports/IFulfillPaymentOrderUseCase';
import type { IIdGenerator } from '../ports/IIdGenerator';
import type { IPaymentOrderRepository } from '../ports/IPaymentOrderRepository';
import type { ITransactionManager } from '../ports/ITransactionManager';

export class FulfillPaymentOrderUseCase implements IFulfillPaymentOrderUseCase {
  constructor(
    private readonly paymentOrderRepository: IPaymentOrderRepository,
    private readonly creditWalletRepository: ICreditWalletRepository,
    private readonly creditTransactionRepository: ICreditTransactionRepository,
    private readonly idGenerator: IIdGenerator,
    private readonly transactionManager: ITransactionManager,
  ) {}

  async execute(input: FulfillPaymentOrderInputDto): Promise<FulfillPaymentOrderOutputDto> {
    const fulfillment = await this.transactionManager.runInTransaction(async (tx) => {
      const capturedOrder = await this.paymentOrderRepository.markCapturedIfCreated(
        {
          razorpayOrderId: input.razorpayOrderId,
          razorpayPaymentId: input.razorpayPaymentId,
          razorpaySignature: input.razorpaySignature,
        },
        tx,
      );

      if (!capturedOrder) {
        return null;
      }

      const wallet = await this.creditWalletRepository.addCredits(
        capturedOrder.userId,
        capturedOrder.credits,
        tx,
      );

      const transaction = CreditTransaction.createNew({
        id: this.idGenerator.generate(),
        userId: capturedOrder.userId,
        paymentOrderId: capturedOrder.id,
        amount: capturedOrder.credits,
        status: 'completed',
        type: 'purchase',
        description: CREDIT_MESSAGES.purchaseDescription(
          capturedOrder.credits,
          capturedOrder.packId,
        ),
        balanceAfter: wallet.balance,
      });

      await this.creditTransactionRepository.create(transaction, tx);

      return {
        order: capturedOrder,
        alreadyCaptured: false,
        wallet,
      };
    });

    if (fulfillment) {
      return fulfillment;
    }

    const existingOrder = await this.paymentOrderRepository.findByRazorpayOrderId(
      input.razorpayOrderId,
    );

    if (!existingOrder) {
      throw AppError.notFound(CREDIT_MESSAGES.PAYMENT_ORDER_NOT_FOUND);
    }

    if (existingOrder.status === 'captured') {
      return {
        order: existingOrder,
        alreadyCaptured: true,
        wallet: null,
      };
    }

    throw AppError.badRequest(CREDIT_MESSAGES.ORDER_NOT_CAPTURABLE);
  }
}
