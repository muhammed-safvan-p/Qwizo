import type { NextFunction, Request, Response } from 'express';
import { COMMON_MESSAGES } from '../../../../shared/constants/messages';
import { AppError } from '../../../../shared/errors/AppError';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse';
import { CREDIT_MESSAGES } from '../../application/constants/creditMessages';
import type { ICreatePaymentOrderUseCase } from '../../application/ports/ICreatePaymentOrderUseCase';
import type { CreatePaymentOrderInput } from '../validators/createPaymentOrder.validator';

export class CreatePaymentOrderController {
  constructor(private readonly createPaymentOrderUseCase: ICreatePaymentOrderUseCase) {}

  handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.userId) {
        throw AppError.unauthorized(COMMON_MESSAGES.UNAUTHORIZED);
      }

      const { packId } = req.body as CreatePaymentOrderInput;
      const result = await this.createPaymentOrderUseCase.execute({
        userId: req.userId,
        packId,
      });

      ApiResponse.created(res, result, CREDIT_MESSAGES.ORDER_CREATED);
    } catch (error) {
      next(error);
    }
  };
}
