import { Router } from 'express';
import { handleRazorpayWebhookController } from '../../credit.module';
import { CREDIT_ROUTES } from '../constants/creditRoutes';

const creditWebhookRouter: Router = Router();

creditWebhookRouter.post(CREDIT_ROUTES.WEBHOOK_ROOT, handleRazorpayWebhookController.handle);

export default creditWebhookRouter;
