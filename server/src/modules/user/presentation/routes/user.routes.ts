import { Router } from 'express';
import { validateRequest } from '../../../../shared/presentation/middlewares/validateRequest.middleware';
import { updateProfileSchema } from '../validators/updateProfile.validator';
import { changePasswordSchema } from '../validators/changePassword.validator';
import {
  authenticateMiddleware,
  getUserProfileController,
  updateUserProfileController,
  changePasswordController,
} from '../../user.container';
import { USER_ROUTES } from '../constants/userRoutes';

const userRouter: Router = Router();

userRouter.get(USER_ROUTES.PROFILE, authenticateMiddleware, getUserProfileController.handle);
userRouter.patch(
  USER_ROUTES.PROFILE,
  authenticateMiddleware,
  validateRequest({ body: updateProfileSchema }),
  updateUserProfileController.handle,
);
userRouter.patch(
  USER_ROUTES.CHANGE_PASSWORD,
  authenticateMiddleware,
  validateRequest({ body: changePasswordSchema }),
  changePasswordController.handle,
);

export default userRouter;
