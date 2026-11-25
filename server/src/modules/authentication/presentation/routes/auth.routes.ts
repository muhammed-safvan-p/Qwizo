import { Router } from 'express';
import {
  registerController,
  verifyOtpController,
  loginController,
  getCurrentUserController,
  authenticateMiddleware,
} from '../../authentication.container.js';

const authRouter: Router = Router();

authRouter.post('/register', registerController.handle);
authRouter.post('/verify-otp', verifyOtpController.handle);
authRouter.post('/login', loginController.handle);
authRouter.get('/me', authenticateMiddleware, getCurrentUserController.handle);

export default authRouter;
