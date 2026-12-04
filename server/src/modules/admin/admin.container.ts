import { MongoAdminUserRepository } from './infrastructure/repositories/MongoAdminUserRepository';
import { GetUsersListUseCase } from './application/use-cases/GetUsersListUseCase';
import { GetUserByIdUseCase } from './application/use-cases/GetUserByIdUseCase';
import { GetUsersListController } from './presentation/controllers/GetUsersListController';
import { GetUserByIdController } from './presentation/controllers/GetUserByIdController';
import { authenticateMiddleware, authorizeRole } from '../authentication/authentication.module';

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
