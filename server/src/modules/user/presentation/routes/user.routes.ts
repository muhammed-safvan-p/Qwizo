import { Router } from 'express';
import {
  authenticateMiddleware,
  getUserProfileController,
  updateUserProfileController,
  changePasswordController,
} from '../../user.container.js';

const userRouter: Router = Router();

userRouter.get('/profile', authenticateMiddleware, getUserProfileController.handle);
userRouter.patch('/profile', authenticateMiddleware, updateUserProfileController.handle);
userRouter.patch('/change-password', authenticateMiddleware, changePasswordController.handle);

export default userRouter;
