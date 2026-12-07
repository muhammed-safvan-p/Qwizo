import { authenticateMiddleware, authorizeRole } from '../authentication/authentication.module';
import { GetCreditConfigUseCase } from './application/use-cases/GetCreditConfigUseCase';
import { UpdateSignupBonusUseCase } from './application/use-cases/UpdateSignupBonusUseCase';
import { UpdateCreditPacksUseCase } from './application/use-cases/UpdateCreditPacksUseCase';
import { UpdateCreditRulesUseCase } from './application/use-cases/UpdateCreditRulesUseCase';
import { MongoCreditConfigRepository } from './infrastructure/repositories/MongoCreditConfigRepository';
import { GetCreditConfigController } from './presentation/controllers/GetCreditConfigController';
import { UpdateSignupBonusController } from './presentation/controllers/UpdateSignupBonusController';
import { UpdateCreditPacksController } from './presentation/controllers/UpdateCreditPacksController';
import { UpdateCreditRulesController } from './presentation/controllers/UpdateCreditRulesController';

// adapters & services
const creditConfigRepo = new MongoCreditConfigRepository();

// use cases
const getCreditConfigUseCase = new GetCreditConfigUseCase(creditConfigRepo);
const updateSignupBonusUseCase = new UpdateSignupBonusUseCase(creditConfigRepo);
const updateCreditPacksUseCase = new UpdateCreditPacksUseCase(creditConfigRepo);
const updateCreditRulesUseCase = new UpdateCreditRulesUseCase(creditConfigRepo);

// middlewares
export { authenticateMiddleware, authorizeRole };

// controllers
export const getCreditConfigController = new GetCreditConfigController(getCreditConfigUseCase);
export const updateSignupBonusController = new UpdateSignupBonusController(
  updateSignupBonusUseCase,
);
export const updateCreditPacksController = new UpdateCreditPacksController(
  updateCreditPacksUseCase,
);
export const updateCreditRulesController = new UpdateCreditRulesController(
  updateCreditRulesUseCase,
);
