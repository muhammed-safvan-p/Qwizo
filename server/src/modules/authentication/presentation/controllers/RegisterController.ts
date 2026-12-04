import type { Request, Response, NextFunction } from 'express';
import type { RegisterDto } from '../validators/register.validator';
import type { IInitiateRegistrationUseCase } from '../../application/ports/IInitiateRegistrationUseCase';
import { ApiResponse } from '../../../../shared/presentation/utils/ApiResponse';

export class RegisterController {
  constructor(private readonly initiateRegistrationUseCase: IInitiateRegistrationUseCase) {}

  handle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const validated = req.body as RegisterDto;

      const result = await this.initiateRegistrationUseCase.execute({
        fullName: validated.fullName,
        email: validated.email,
        password: validated.password,
      });

      ApiResponse.created(
        res,
        {
          email: result.email,
          expiresInSeconds: result.expiresInSeconds,
        },
        result.message,
      );
    } catch (error) {
      next(error);
    }
  };
}
