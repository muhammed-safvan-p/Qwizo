import { AppError } from '../../../../shared/errors/AppError';
import { PaymentOrder } from '../../domain/entities/PaymentOrder';
import { CREDIT_MESSAGES } from '../constants/creditMessages';
import type {
  CreatePaymentOrderInputDto,
  CreatePaymentOrderOutputDto,
} from '../dtos/CreatePaymentOrderDto';
import type { ICreatePaymentOrderUseCase } from '../ports/ICreatePaymentOrderUseCase';
import type { ICreditConfigRepository } from '../ports/ICreditConfigRepository';
import type { IIdGenerator } from '../ports/IIdGenerator';
import type { IPaymentGateway } from '../ports/IPaymentGateway';
import type { IPaymentOrderRepository } from '../ports/IPaymentOrderRepository';

export class CreatePaymentOrderUseCase implements ICreatePaymentOrderUseCase {
  constructor(
    private readonly creditConfigRepository: ICreditConfigRepository,
    private readonly paymentOrderRepository: IPaymentOrderRepository,
    private readonly paymentGateway: IPaymentGateway,
    private readonly idGenerator: IIdGenerator,
  ) {}

  async execute(input: CreatePaymentOrderInputDto): Promise<CreatePaymentOrderOutputDto> {
    const config = await this.creditConfigRepository.getConfig();
    if (!config) {
      throw AppError.notFound(CREDIT_MESSAGES.CONFIG_NOT_FOUND);
    }

    const pack = config.findActivePack(input.packId);
    if (!pack) {
      throw AppError.notFound(CREDIT_MESSAGES.PACK_NOT_FOUND);
    }

    const amountPaise = Math.round(pack.priceINR * 100);
    const orderId = this.idGenerator.generate();
    const receipt = `qwizo_${orderId.slice(0, 12)}`;

    const gatewayOrder = await this.paymentGateway.createOrder({
      amountPaise,
      currency: 'INR',
      receipt,
      notes: {
        userId: input.userId,
        packId: pack.packId,
      },
    });

    const order = PaymentOrder.createNew({
      id: orderId,
      userId: input.userId,
      packId: pack.packId,
      credits: pack.credits,
      amountPaise,
      currency: gatewayOrder.currency,
      receipt,
      razorpayOrderId: gatewayOrder.razorpayOrderId,
    });

    const savedOrder = await this.paymentOrderRepository.create(order);

    return {
      orderId: savedOrder.id,
      razorpayOrderId: savedOrder.razorpayOrderId,
      amountPaise: savedOrder.amountPaise,
      currency: savedOrder.currency,
      keyId: this.paymentGateway.getKeyId(),
      credits: savedOrder.credits,
      packId: savedOrder.packId,
    };
  }
}
