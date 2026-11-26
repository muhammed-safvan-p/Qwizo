import { MongoAdminUserRepository } from './infrastructure/repositories/MongoAdminUserRepository.js';
import { GetUsersListUseCase } from './application/use-cases/GetUsersListUseCase.js';
import { GetUserByIdUseCase } from './application/use-cases/GetUserByIdUseCase.js';
import { GetUsersListController } from './presentation/controllers/GetUsersListController.js';
import { GetUserByIdController } from './presentation/controllers/GetUserByIdController.js';
import {
  authenticateMiddleware,
  authorizeRole,
} from '../authentication/authentication.container.js';

// adapters & services
const adminUserRepo = new MongoAdminUserRepository();

// use cases
const getUsersListUseCase = new GetUsersListUseCase(adminUserRepo);
const getUserByIdUseCase = new GetUserByIdUseCase(adminUserRepo);

// middlewares
export { authenticateMiddleware, authorizeRole };

// controllers
export const getUsersListController = new GetUsersListController(getUsersListUseCase);
export const getUserByIdController = new GetUserByIdController(getUserByIdUseCase);
