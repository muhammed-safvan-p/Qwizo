import { MongoUserProfileRepository } from './infrastructure/repositories/MongoUserProfileRepository.js';
import { GetUserProfileUseCase } from './application/use-cases/GetUserProfileUseCase.js';
import { UpdateUserProfileUseCase } from './application/use-cases/UpdateUserProfileUseCase.js';
import { GetUserProfileController } from './presentation/controllers/GetUserProfileController.js';
import { UpdateUserProfileController } from './presentation/controllers/UpdateUserProfileController.js';
import { authenticateMiddleware } from '../authentication/authentication.container.js';

// adapters & services
const userProfileRepo = new MongoUserProfileRepository();

// use cases
const getUserProfileUseCase = new GetUserProfileUseCase(userProfileRepo);
const updateUserProfileUseCase = new UpdateUserProfileUseCase(userProfileRepo);

// middlewares
export { authenticateMiddleware };

// controllers
export const getUserProfileController = new GetUserProfileController(getUserProfileUseCase);
export const updateUserProfileController = new UpdateUserProfileController(
  updateUserProfileUseCase,
);
