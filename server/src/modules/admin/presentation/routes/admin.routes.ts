import { Router } from 'express';
import { validateRequest } from '../../../../shared/presentation/middlewares/validateRequest.middleware';
import {
  getUsersQuerySchema,
  getUserParamsSchema,
  updateUserStatusSchema,
} from '../validators/adminUser.validator';
import {
  authenticateMiddleware,
  authorizeRole,
  getUsersListController,
  getUserByIdController,
  updateUserStatusController,
} from '../../admin.container';
import { ADMIN_ROUTES } from '../constants/adminRoutes';

const adminRouter: Router = Router();

adminRouter.use(authenticateMiddleware, authorizeRole('ADMIN'));

adminRouter.get(
  ADMIN_ROUTES.USERS,
  validateRequest({ query: getUsersQuerySchema }),
  getUsersListController.handle,
);
adminRouter.get(
  ADMIN_ROUTES.USER_BY_ID,
  validateRequest({ params: getUserParamsSchema }),
  getUserByIdController.handle,
);
adminRouter.patch(
  ADMIN_ROUTES.USER_STATUS,
  validateRequest({ params: getUserParamsSchema, body: updateUserStatusSchema }),
  updateUserStatusController.handle,
);

export default adminRouter;
