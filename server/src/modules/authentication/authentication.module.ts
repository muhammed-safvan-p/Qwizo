import { MongoUserRepository } from './infrastructure/repositories/MongoUserRepository';
import { MongoPendingRegistrationRepository } from './infrastructure/repositories/MongoPendingRegistrationRepository';
import { MongoPasswordResetTokenRepository } from './infrastructure/repositories/MongoPasswordResetTokenRepository';
import { Argon2PasswordHasher } from './infrastructure/services/Argon2PasswordHasher';
import { CryptoOtpGenerator } from './infrastructure/services/CryptoOtpGenerator';
import { CryptoOtpHasher } from './infrastructure/services/CryptoOtpHasher';
import { CryptoResetTokenService } from './infrastructure/services/CryptoResetTokenService';
import { ResendEmailService } from './infrastructure/services/ResendEmailService';
import { UuidGenerator } from './infrastructure/services/UuidGenerator';
import { JwtTokenGenerator } from './infrastructure/services/JwtTokenGenerator';
import { GoogleAuthService } from './infrastructure/services/GoogleAuthService';
import { CreditSignupBonusAdapter } from './infrastructure/services/CreditSignupBonusAdapter';
import { grantSignupBonusUseCase } from '../credit/credit.services';

import { InitiateRegistrationUseCase } from './application/use-cases/InitiateRegistrationUseCase';
import { VerifyOtpUseCase } from './application/use-cases/VerifyOtpUseCase';
import { LoginUseCase } from './application/use-cases/LoginUseCase';
import { GetCurrentUserUseCase } from './application/use-cases/GetCurrentUserUseCase';
import { RefreshTokenUseCase } from './application/use-cases/RefreshTokenUseCase';
import { ForgotPasswordUseCase } from './application/use-cases/ForgotPasswordUseCase';
import { VerifyResetTokenUseCase } from './application/use-cases/VerifyResetTokenUseCase';
import { ResetPasswordUseCase } from './application/use-cases/ResetPasswordUseCase';
import { GoogleAuthUseCase } from './application/use-cases/GoogleAuthUseCase';

import { createAuthenticateMiddleware } from './presentation/middlewares/authenticate.middleware';
import { authorizeRole } from './presentation/middlewares/authorize.middleware';

import { RegisterController } from './presentation/controllers/RegisterController';
import { VerifyOtpController } from './presentation/controllers/VerifyOtpController';
import { LoginController } from './presentation/controllers/LoginController';
import { GetCurrentUserController } from './presentation/controllers/GetCurrentUserController';
import { LogoutController } from './presentation/controllers/LogoutController';
import { RefreshTokenController } from './presentation/controllers/RefreshTokenController';
import { ForgotPasswordController } from './presentation/controllers/ForgotPasswordController';
import { VerifyResetTokenController } from './presentation/controllers/VerifyResetTokenController';
import { ResetPasswordController } from './presentation/controllers/ResetPasswordController';
import { GoogleAuthController } from './presentation/controllers/GoogleAuthController';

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
const googleAuthService = new GoogleAuthService(
  process.env.GOOGLE_CLIENT_ID ?? '',
  process.env.GOOGLE_CLIENT_SECRET ?? '',
);
const signupBonusService = new CreditSignupBonusAdapter(grantSignupBonusUseCase);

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
  signupBonusService,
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
const googleAuthUseCase = new GoogleAuthUseCase(
  userRepo,
  googleAuthService,
  idGenerator,
  jwtTokenGenerator,
  signupBonusService,
);

// middlewares
export const authenticateMiddleware = createAuthenticateMiddleware(jwtTokenGenerator, userRepo);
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
export const googleAuthController = new GoogleAuthController(googleAuthUseCase);
