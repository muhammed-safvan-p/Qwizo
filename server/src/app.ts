import express, { type Application } from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import morgan from 'morgan';
import { notFoundHandler } from './shared/presentation/middlewares/notFoundHandler.js';
import { errorHandler } from './shared/presentation/middlewares/errorHandler.js';
import authRouter from './modules/authentication/presentation/routes/auth.routes.js';
import userRouter from './modules/user/presentation/routes/user.routes.js';
import adminRouter from './modules/admin/presentation/routes/admin.routes.js';

const app: Application = express();

// Middlewares
const morganFormat = process.env.NODE_ENV === 'production' ? 'combined' : 'dev';
app.use(morgan(morganFormat));
app.use(express.json());
app.use(cookieParser());
app.use(cors());

// Health check endpoint
app.get('/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server running fine.',
  });
});

// Authentication routes
app.use('/api/auth', authRouter);

// User routes
app.use('/api/users', userRouter);

// Admin routes
app.use('/api/admin', adminRouter);

// 404 handler for undefined routes
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
