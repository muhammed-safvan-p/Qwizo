import { Router } from 'express';
import {
  authenticateMiddleware,
  authorizeRole,
  getUsersListController,
  getUserByIdController,
} from '../../admin.container.js';

const adminRouter: Router = Router();

adminRouter.use(authenticateMiddleware, authorizeRole('ADMIN'));

adminRouter.get('/users', getUsersListController.handle);
adminRouter.get('/users/:userId', getUserByIdController.handle);

export default adminRouter;
