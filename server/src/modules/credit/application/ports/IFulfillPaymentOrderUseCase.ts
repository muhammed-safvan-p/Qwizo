import type { IUseCase } from '../../../../shared/application/IUseCase';
import type {
  FulfillPaymentOrderInputDto,
  FulfillPaymentOrderOutputDto,
} from '../dtos/FulfillPaymentOrderDto';

export type IFulfillPaymentOrderUseCase = IUseCase<
  FulfillPaymentOrderInputDto,
  FulfillPaymentOrderOutputDto
>;
