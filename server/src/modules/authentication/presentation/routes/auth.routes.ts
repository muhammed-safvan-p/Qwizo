import { Router } from 'express';
import {
  registerController,
  verifyOtpController,
  loginController,
  getCurrentUserController,
  logoutController,
  refreshTokenController,
  changePasswordController,
  authenticateMiddleware,
} from '../../authentication.container.js';

const authRouter: Router = Router();

authRouter.post('/register', registerController.handle);
authRouter.post('/verify-otp', verifyOtpController.handle);
authRouter.post('/login', loginController.handle);
authRouter.get('/me', authenticateMiddleware, getCurrentUserController.handle);
authRouter.post('/logout', logoutController.handle);
authRouter.post('/refresh', refreshTokenController.handle);
authRouter.patch('/change-password', authenticateMiddleware, changePasswordController.handle);

export default authRouter;
