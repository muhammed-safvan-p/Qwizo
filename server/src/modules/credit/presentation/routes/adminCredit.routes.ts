import { Router } from 'express';
import { validateRequest } from '../../../../shared/presentation/middlewares/validateRequest.middleware';
import {
  authenticateMiddleware,
  authorizeRole,
  getAdminCreditTransactionsController,
  getCreditConfigController,
  updateSignupBonusController,
  updateCreditPacksController,
  updateCreditRulesController,
} from '../../credit.module';
import { ADMIN_CREDIT_ROUTES } from '../constants/creditRoutes';
import { getCreditTransactionsQuerySchema } from '../validators/getCreditTransactions.validator';
import { updateCreditPacksSchema } from '../validators/updateCreditPacks.validator';
import { updateCreditRulesSchema } from '../validators/updateCreditRules.validator';
import { updateSignupBonusSchema } from '../validators/updateSignupBonus.validator';

const adminCreditRouter: Router = Router();

adminCreditRouter.use(authenticateMiddleware, authorizeRole('ADMIN'));

adminCreditRouter.get(ADMIN_CREDIT_ROUTES.CREDIT_CONFIG, getCreditConfigController.handle);
adminCreditRouter.get(
  ADMIN_CREDIT_ROUTES.CREDIT_TRANSACTIONS,
  validateRequest({ query: getCreditTransactionsQuerySchema }),
  getAdminCreditTransactionsController.handle,
);
adminCreditRouter.patch(
  ADMIN_CREDIT_ROUTES.SIGNUP_BONUS,
  validateRequest({ body: updateSignupBonusSchema }),
  updateSignupBonusController.handle,
);
adminCreditRouter.patch(
  ADMIN_CREDIT_ROUTES.CREDIT_PACKS,
  validateRequest({ body: updateCreditPacksSchema }),
  updateCreditPacksController.handle,
);
adminCreditRouter.patch(
  ADMIN_CREDIT_ROUTES.CREDIT_RULES,
  validateRequest({ body: updateCreditRulesSchema }),
  updateCreditRulesController.handle,
);

export default adminCreditRouter;
