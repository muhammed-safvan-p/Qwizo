import { Router } from 'express';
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
  authenticateMiddleware,
} from '../../authentication.container.js';

const authRouter: Router = Router();

authRouter.post('/register', registerController.handle);
authRouter.post('/verify-otp', verifyOtpController.handle);
authRouter.post('/login', loginController.handle);
authRouter.get('/me', authenticateMiddleware, getCurrentUserController.handle);
authRouter.post('/logout', logoutController.handle);
authRouter.post('/refresh', refreshTokenController.handle);
authRouter.post('/forgot-password', forgotPasswordController.handle);
authRouter.get('/reset-password/verify', verifyResetTokenController.handle);
authRouter.post('/reset-password', resetPasswordController.handle);

export default authRouter;
