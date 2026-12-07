import type { IUseCase } from '../../../../shared/application/IUseCase';
import type { VerifyPaymentInputDto, VerifyPaymentOutputDto } from '../dtos/VerifyPaymentDto';

export type IVerifyPaymentUseCase = IUseCase<VerifyPaymentInputDto, VerifyPaymentOutputDto>;
