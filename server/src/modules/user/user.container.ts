import { MongoUserProfileRepository } from './infrastructure/repositories/MongoUserProfileRepository';
import { Argon2PasswordHasher } from '../authentication/infrastructure/services/Argon2PasswordHasher';
import { GetUserProfileUseCase } from './application/use-cases/GetUserProfileUseCase';
import { UpdateUserProfileUseCase } from './application/use-cases/UpdateUserProfileUseCase';
import { ChangePasswordUseCase } from './application/use-cases/ChangePasswordUseCase';
import { GetUserProfileController } from './presentation/controllers/GetUserProfileController';
import { UpdateUserProfileController } from './presentation/controllers/UpdateUserProfileController';
import { ChangePasswordController } from './presentation/controllers/ChangePasswordController';
import { authenticateMiddleware } from '../authentication/authentication.module';

// adapters & services
const userProfileRepo = new MongoUserProfileRepository();
const passwordHasher = new Argon2PasswordHasher();

// use cases
const getUserProfileUseCase = new GetUserProfileUseCase(userProfileRepo);
const updateUserProfileUseCase = new UpdateUserProfileUseCase(userProfileRepo);
const changePasswordUseCase = new ChangePasswordUseCase(userProfileRepo, passwordHasher);

// middlewares
export { authenticateMiddleware };

// controllers
export const getUserProfileController = new GetUserProfileController(getUserProfileUseCase);
export const updateUserProfileController = new UpdateUserProfileController(
  updateUserProfileUseCase,
);
export const changePasswordController = new ChangePasswordController(changePasswordUseCase);
