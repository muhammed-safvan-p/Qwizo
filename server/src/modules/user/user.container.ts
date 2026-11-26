import { MongoUserProfileRepository } from './infrastructure/repositories/MongoUserProfileRepository.js';
import { Argon2PasswordHasher } from '../authentication/infrastructure/services/Argon2PasswordHasher.js';
import { GetUserProfileUseCase } from './application/use-cases/GetUserProfileUseCase.js';
import { UpdateUserProfileUseCase } from './application/use-cases/UpdateUserProfileUseCase.js';
import { ChangePasswordUseCase } from './application/use-cases/ChangePasswordUseCase.js';
import { GetUserProfileController } from './presentation/controllers/GetUserProfileController.js';
import { UpdateUserProfileController } from './presentation/controllers/UpdateUserProfileController.js';
import { ChangePasswordController } from './presentation/controllers/ChangePasswordController.js';
import { authenticateMiddleware } from '../authentication/authentication.container.js';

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
