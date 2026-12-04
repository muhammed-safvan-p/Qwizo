import type { Request, Response, NextFunction } from 'express';
import type { IInitiateVerifyOtpUseCase } from '../../application/ports/IInitiateVerifyOtpUseCase';
import type { VerifyOtpInput } from '../validators/verifyOtp.validator';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse';
import { UserMapper } from '../mappers/UserMapper';
import { API_BASE_ROUTES } from '../../../../shared/presentation/constants/apiRoutes';

export class VerifyOtpController {
  constructor(private readonly initiateVerifyOtpUseCase: IInitiateVerifyOtpUseCase) {}

  handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const validated = req.body as VerifyOtpInput;

      const result = await this.initiateVerifyOtpUseCase.execute(validated);

      res.cookie('refresh-token', result.refreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: 'strict',
        path: API_BASE_ROUTES.AUTH,
        maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
      });

      ApiResponse.created(
        res,
        {
          accessToken: result.accessToken,
          user: UserMapper.toResponse(result.user),
        },
        result.message,
      );
    } catch (error) {
      next(error);
    }
  };
}
