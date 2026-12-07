import type { IUseCase } from '../../../../shared/application/IUseCase';
import type {
  HandleRazorpayWebhookInputDto,
  HandleRazorpayWebhookOutputDto,
} from '../dtos/HandleRazorpayWebhookDto';

export type IHandleRazorpayWebhookUseCase = IUseCase<
  HandleRazorpayWebhookInputDto,
  HandleRazorpayWebhookOutputDto
>;
