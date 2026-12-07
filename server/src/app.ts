import express, { type Application } from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import morgan from 'morgan';
import { notFoundHandler } from './shared/presentation/middlewares/notFoundHandler';
import { errorHandler } from './shared/presentation/middlewares/errorHandler';
import authRouter from './modules/authentication/presentation/routes/auth.routes';
import userRouter from './modules/user/presentation/routes/user.routes';
import creditRouter from './modules/credit/presentation/routes/credit.routes';
import creditWebhookRouter from './modules/credit/presentation/routes/creditWebhook.routes';
import { CREDIT_ROUTES } from './modules/credit/presentation/constants/creditRoutes';
import adminRouter from './modules/admin/presentation/routes/admin.routes';
import adminCreditRouter from './modules/credit/presentation/routes/adminCredit.routes';
import { API_BASE_ROUTES } from './shared/presentation/constants/apiRoutes';
import { COMMON_MESSAGES } from './shared/constants/messages';

const app: Application = express();

// Middlewares
const morganFormat = process.env.NODE_ENV === 'production' ? 'combined' : 'dev';
app.use(morgan(morganFormat));
app.use(
  `${API_BASE_ROUTES.CREDITS}${CREDIT_ROUTES.WEBHOOK}`,
  express.raw({ type: 'application/json' }),
  creditWebhookRouter,
);
app.use(express.json());
app.use(cookieParser());
app.use(cors());

// Health check endpoint
app.get(API_BASE_ROUTES.HEALTH, (_req, res) => {
  res.status(200).json({
    success: true,
    message: COMMON_MESSAGES.SERVER_RUNNING,
  });
});

// Authentication routes
app.use(API_BASE_ROUTES.AUTH, authRouter);

// User routes
app.use(API_BASE_ROUTES.USERS, userRouter);

// Credit routes
app.use(API_BASE_ROUTES.CREDITS, creditRouter);

// Admin routes
app.use(API_BASE_ROUTES.ADMIN, adminRouter);
app.use(API_BASE_ROUTES.ADMIN, adminCreditRouter);

// 404 handler for undefined routes
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
