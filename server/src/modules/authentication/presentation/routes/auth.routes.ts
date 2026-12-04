import { Router } from 'express';
import { validateRequest } from '../../../../shared/presentation/middlewares/validateRequest.middleware';
import { registerSchema } from '../validators/register.validator';
import { verifyOtpSchema } from '../validators/verifyOtp.validator';
import { loginSchema } from '../validators/login.validator';
import { forgotPasswordSchema } from '../validators/forgotPassword.validator';
import { verifyResetTokenQuerySchema } from '../validators/verifyResetToken.validator';
import { resetPasswordSchema } from '../validators/resetPassword.validator';
import {
  registerController,
  verifyOtpController,
  loginController,
  getCurrentUserController,
  logoutController,
  refreshTokenController,
  forgotPasswordController,
  verifyResetTokenController,
  resetPasswordController,
  googleAuthController,
  authenticateMiddleware,
} from '../../authentication.module';
import { AUTH_ROUTES } from '../constants/authRoutes';

const authRouter: Router = Router();

authRouter.post(
  AUTH_ROUTES.REGISTER,
  validateRequest({ body: registerSchema }),
  registerController.handle,
);
authRouter.post(
  AUTH_ROUTES.VERIFY_OTP,
  validateRequest({ body: verifyOtpSchema }),
  verifyOtpController.handle,
);
authRouter.post(AUTH_ROUTES.LOGIN, validateRequest({ body: loginSchema }), loginController.handle);
authRouter.post(AUTH_ROUTES.GOOGLE, googleAuthController.handle);
authRouter.get(AUTH_ROUTES.ME, authenticateMiddleware, getCurrentUserController.handle);
authRouter.post(AUTH_ROUTES.LOGOUT, logoutController.handle);
authRouter.post(AUTH_ROUTES.REFRESH, refreshTokenController.handle);
authRouter.post(
  AUTH_ROUTES.FORGOT_PASSWORD,
  validateRequest({ body: forgotPasswordSchema }),
  forgotPasswordController.handle,
);
authRouter.get(
  AUTH_ROUTES.VERIFY_RESET_TOKEN,
  validateRequest({ query: verifyResetTokenQuerySchema }),
  verifyResetTokenController.handle,
);
authRouter.post(
  AUTH_ROUTES.RESET_PASSWORD,
  validateRequest({ body: resetPasswordSchema }),
  resetPasswordController.handle,
);

export default authRouter;
