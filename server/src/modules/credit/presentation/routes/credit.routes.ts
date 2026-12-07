import { Router } from 'express';
import { validateRequest } from '../../../../shared/presentation/middlewares/validateRequest.middleware';
import {
  authenticateMiddleware,
  createPaymentOrderController,
  getCreditPacksController,
  getCreditTransactionsController,
  verifyPaymentController,
} from '../../credit.module';
import { CREDIT_ROUTES } from '../constants/creditRoutes';
import { createPaymentOrderSchema } from '../validators/createPaymentOrder.validator';
import { getCreditTransactionsQuerySchema } from '../validators/getCreditTransactions.validator';
import { verifyPaymentSchema } from '../validators/verifyPayment.validator';

const creditRouter: Router = Router();

creditRouter.use(authenticateMiddleware);

creditRouter.get(
  CREDIT_ROUTES.TRANSACTIONS,
  validateRequest({ query: getCreditTransactionsQuerySchema }),
  getCreditTransactionsController.handle,
);

creditRouter.get(CREDIT_ROUTES.PACKS, getCreditPacksController.handle);
creditRouter.post(
  CREDIT_ROUTES.ORDERS,
  validateRequest({ body: createPaymentOrderSchema }),
  createPaymentOrderController.handle,
);
creditRouter.post(
  CREDIT_ROUTES.VERIFY_ORDER,
  validateRequest({ body: verifyPaymentSchema }),
  verifyPaymentController.handle,
);

export default creditRouter;
