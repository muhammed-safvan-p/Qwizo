import type { NextFunction, Request, Response } from 'express';
import { COMMON_MESSAGES } from '../../../../shared/constants/messages';
import { AppError } from '../../../../shared/errors/AppError';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse';
import { CREDIT_MESSAGES } from '../../application/constants/creditMessages';
import type { IVerifyPaymentUseCase } from '../../application/ports/IVerifyPaymentUseCase';
import type { VerifyPaymentInput } from '../validators/verifyPayment.validator';

export class VerifyPaymentController {
  constructor(private readonly verifyPaymentUseCase: IVerifyPaymentUseCase) {}

  handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.userId) {
        throw AppError.unauthorized(COMMON_MESSAGES.UNAUTHORIZED);
      }

      const { razorpayOrderId, razorpayPaymentId, razorpaySignature } =
        req.body as VerifyPaymentInput;

      const result = await this.verifyPaymentUseCase.execute({
        userId: req.userId,
        razorpayOrderId,
        razorpayPaymentId,
        razorpaySignature,
      });

      ApiResponse.ok(res, result, CREDIT_MESSAGES.PAYMENT_VERIFIED);
    } catch (error) {
      next(error);
    }
  };
}
