import { Router } from 'express';
import {
  authenticateMiddleware,
  getUserProfileController,
  updateUserProfileController,
} from '../../user.container.js';

const userRouter: Router = Router();

userRouter.get('/profile', authenticateMiddleware, getUserProfileController.handle);
userRouter.patch('/profile', authenticateMiddleware, updateUserProfileController.handle);

export default userRouter;
