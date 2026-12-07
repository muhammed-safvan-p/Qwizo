import type { IUseCase } from '../../../../shared/application/IUseCase';
import type {
  CreatePaymentOrderInputDto,
  CreatePaymentOrderOutputDto,
} from '../dtos/CreatePaymentOrderDto';

export type ICreatePaymentOrderUseCase = IUseCase<
  CreatePaymentOrderInputDto,
  CreatePaymentOrderOutputDto
>;
