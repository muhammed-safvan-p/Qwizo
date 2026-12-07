import type { NextFunction, Request, Response } from 'express';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse';
import { CREDIT_MESSAGES } from '../../application/constants/creditMessages';
import type { IHandleRazorpayWebhookUseCase } from '../../application/ports/IHandleRazorpayWebhookUseCase';

export class HandleRazorpayWebhookController {
  constructor(private readonly handleRazorpayWebhookUseCase: IHandleRazorpayWebhookUseCase) {}

  handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const signature = req.header('x-razorpay-signature') ?? '';
      const rawBody = Buffer.isBuffer(req.body) ? req.body : JSON.stringify(req.body ?? {});

      const result = await this.handleRazorpayWebhookUseCase.execute({
        rawBody,
        signature,
      });

      ApiResponse.ok(res, result, CREDIT_MESSAGES.WEBHOOK_PROCESSED);
    } catch (error) {
      next(error);
    }
  };
}
