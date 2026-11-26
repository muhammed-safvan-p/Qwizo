import { MongoUserRepository } from './infrastructure/repositories/MongoUserRepository.js';
import { MongoPendingRegistrationRepository } from './infrastructure/repositories/MongoPendingRegistrationRepository.js';
import { MongoPasswordResetTokenRepository } from './infrastructure/repositories/MongoPasswordResetTokenRepository.js';
import { Argon2PasswordHasher } from './infrastructure/services/Argon2PasswordHasher.js';
import { CryptoOtpGenerator } from './infrastructure/services/CryptoOtpGenerator.js';
import { CryptoOtpHasher } from './infrastructure/services/CryptoOtpHasher.js';
import { CryptoResetTokenService } from './infrastructure/services/CryptoResetTokenService.js';
import { ResendEmailService } from './infrastructure/services/ResendEmailService.js';
import { UuidGenerator } from './infrastructure/services/UuidGenerator.js';
import { JwtTokenGenerator } from './infrastructure/services/JwtTokenGenerator.js';

import { InitiateRegistrationUseCase } from './application/use-cases/InitiateRegistrationUseCase.js';
import { VerifyOtpUseCase } from './application/use-cases/VerifyOtpUseCase.js';
import { LoginUseCase } from './application/use-cases/LoginUseCase.js';
import { GetCurrentUserUseCase } from './application/use-cases/GetCurrentUserUseCase.js';
import { RefreshTokenUseCase } from './application/use-cases/RefreshTokenUseCase.js';
import { ForgotPasswordUseCase } from './application/use-cases/ForgotPasswordUseCase.js';
import { VerifyResetTokenUseCase } from './application/use-cases/VerifyResetTokenUseCase.js';
import { ResetPasswordUseCase } from './application/use-cases/ResetPasswordUseCase.js';

import { createAuthenticateMiddleware } from './presentation/middlewares/authenticate.middleware.js';
import { authorizeRole } from './presentation/middlewares/authorize.middleware.js';

import { RegisterController } from './presentation/controllers/RegisterController.js';
import { VerifyOtpController } from './presentation/controllers/VerifyOtpController.js';
import { LoginController } from './presentation/controllers/LoginController.js';
import { GetCurrentUserController } from './presentation/controllers/GetCurrentUserController.js';
import { LogoutController } from './presentation/controllers/LogoutController.js';
import { RefreshTokenController } from './presentation/controllers/RefreshTokenController.js';
import { ForgotPasswordController } from './presentation/controllers/ForgotPasswordController.js';
import { VerifyResetTokenController } from './presentation/controllers/VerifyResetTokenController.js';
import { ResetPasswordController } from './presentation/controllers/ResetPasswordController.js';

// adapters & services
const userRepo = new MongoUserRepository();
const pendingRegistrationRepo = new MongoPendingRegistrationRepository();
const passwordResetTokenRepo = new MongoPasswordResetTokenRepository();
const passwordHasher = new Argon2PasswordHasher();
const otpGenerator = new CryptoOtpGenerator();
const otpHasher = new CryptoOtpHasher();
const resetTokenService = new CryptoResetTokenService();
const emailService = new ResendEmailService();
const idGenerator = new UuidGenerator();
const jwtTokenGenerator = new JwtTokenGenerator();

//use cases
const initiateRegistrationUseCase = new InitiateRegistrationUseCase(
  userRepo,
  pendingRegistrationRepo,
  passwordHasher,
  otpGenerator,
  otpHasher,
  emailService,
  idGenerator,
);

const verifyOtpUseCase = new VerifyOtpUseCase(
  pendingRegistrationRepo,
  otpHasher,
  idGenerator,
  userRepo,
  jwtTokenGenerator,
);

const loginUseCase = new LoginUseCase(userRepo, passwordHasher, jwtTokenGenerator);
const getCurrentUserUseCase = new GetCurrentUserUseCase(userRepo);
const refreshTokenUseCase = new RefreshTokenUseCase(jwtTokenGenerator, userRepo);
const parsedResetExpiryMinutes = Number(process.env.PASSWORD_RESET_TOKEN_EXPIRY_MINUTES);
const passwordResetExpiryMinutes =
  Number.isFinite(parsedResetExpiryMinutes) && parsedResetExpiryMinutes > 0
    ? parsedResetExpiryMinutes
    : 15;
const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';

const forgotPasswordUseCase = new ForgotPasswordUseCase(
  userRepo,
  passwordResetTokenRepo,
  resetTokenService,
  emailService,
  idGenerator,
  frontendUrl,
  passwordResetExpiryMinutes,
);
const verifyResetTokenUseCase = new VerifyResetTokenUseCase(
  passwordResetTokenRepo,
  resetTokenService,
);
const resetPasswordUseCase = new ResetPasswordUseCase(
  passwordResetTokenRepo,
  userRepo,
  resetTokenService,
  passwordHasher,
);

// middlewares
export const authenticateMiddleware = createAuthenticateMiddleware(jwtTokenGenerator);
export { authorizeRole };

// controllers
export const registerController = new RegisterController(initiateRegistrationUseCase);
export const verifyOtpController = new VerifyOtpController(verifyOtpUseCase);
export const loginController = new LoginController(loginUseCase);
export const getCurrentUserController = new GetCurrentUserController(getCurrentUserUseCase);
export const logoutController = new LogoutController();
export const refreshTokenController = new RefreshTokenController(refreshTokenUseCase);
export const forgotPasswordController = new ForgotPasswordController(forgotPasswordUseCase);
export const verifyResetTokenController = new VerifyResetTokenController(verifyResetTokenUseCase);
export const resetPasswordController = new ResetPasswordController(resetPasswordUseCase);
