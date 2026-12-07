import { authenticateMiddleware, authorizeRole } from '../authentication/authentication.module';
import { userCreditStore } from '../authentication/authentication.services';
import { CreatePaymentOrderUseCase } from './application/use-cases/CreatePaymentOrderUseCase';
import { FulfillPaymentOrderUseCase } from './application/use-cases/FulfillPaymentOrderUseCase';
import { GetAdminCreditTransactionsUseCase } from './application/use-cases/GetAdminCreditTransactionsUseCase';
import { GetCreditConfigUseCase } from './application/use-cases/GetCreditConfigUseCase';
import { GetCreditPacksUseCase } from './application/use-cases/GetCreditPacksUseCase';
import { GetCreditTransactionsUseCase } from './application/use-cases/GetCreditTransactionsUseCase';
import { HandleRazorpayWebhookUseCase } from './application/use-cases/HandleRazorpayWebhookUseCase';
import { UpdateSignupBonusUseCase } from './application/use-cases/UpdateSignupBonusUseCase';
import { UpdateCreditPacksUseCase } from './application/use-cases/UpdateCreditPacksUseCase';
import { UpdateCreditRulesUseCase } from './application/use-cases/UpdateCreditRulesUseCase';
import { VerifyPaymentUseCase } from './application/use-cases/VerifyPaymentUseCase';
import { MongoCreditConfigRepository } from './infrastructure/repositories/MongoCreditConfigRepository';
import { MongoCreditTransactionRepository } from './infrastructure/repositories/MongoCreditTransactionRepository';
import { MongoCreditWalletRepository } from './infrastructure/repositories/MongoCreditWalletRepository';
import { MongoPaymentOrderRepository } from './infrastructure/repositories/MongoPaymentOrderRepository';
import { MongoTransactionManager } from './infrastructure/services/MongoTransactionManager';
import { RazorpayPaymentGateway } from './infrastructure/services/RazorpayPaymentGateway';
import { UuidGenerator } from './infrastructure/services/UuidGenerator';
import { CreatePaymentOrderController } from './presentation/controllers/CreatePaymentOrderController';
import { GetAdminCreditTransactionsController } from './presentation/controllers/GetAdminCreditTransactionsController';
import { GetCreditConfigController } from './presentation/controllers/GetCreditConfigController';
import { GetCreditPacksController } from './presentation/controllers/GetCreditPacksController';
import { GetCreditTransactionsController } from './presentation/controllers/GetCreditTransactionsController';
import { HandleRazorpayWebhookController } from './presentation/controllers/HandleRazorpayWebhookController';
import { UpdateSignupBonusController } from './presentation/controllers/UpdateSignupBonusController';
import { UpdateCreditPacksController } from './presentation/controllers/UpdateCreditPacksController';
import { UpdateCreditRulesController } from './presentation/controllers/UpdateCreditRulesController';
import { VerifyPaymentController } from './presentation/controllers/VerifyPaymentController';

// adapters & services
const creditConfigRepo = new MongoCreditConfigRepository();
const creditTransactionRepo = new MongoCreditTransactionRepository();
const paymentOrderRepo = new MongoPaymentOrderRepository();
const creditWalletRepo = new MongoCreditWalletRepository(userCreditStore);
const paymentGateway = new RazorpayPaymentGateway();
const idGenerator = new UuidGenerator();
const transactionManager = new MongoTransactionManager();

// use cases
const getCreditConfigUseCase = new GetCreditConfigUseCase(creditConfigRepo);
const getCreditPacksUseCase = new GetCreditPacksUseCase(creditConfigRepo);
const getCreditTransactionsUseCase = new GetCreditTransactionsUseCase(creditTransactionRepo);
const getAdminCreditTransactionsUseCase = new GetAdminCreditTransactionsUseCase(
  creditTransactionRepo,
  userCreditStore,
);
const updateSignupBonusUseCase = new UpdateSignupBonusUseCase(creditConfigRepo);
const updateCreditPacksUseCase = new UpdateCreditPacksUseCase(creditConfigRepo);
const updateCreditRulesUseCase = new UpdateCreditRulesUseCase(creditConfigRepo);
const createPaymentOrderUseCase = new CreatePaymentOrderUseCase(
  creditConfigRepo,
  paymentOrderRepo,
  paymentGateway,
  idGenerator,
);
const fulfillPaymentOrderUseCase = new FulfillPaymentOrderUseCase(
  paymentOrderRepo,
  creditWalletRepo,
  creditTransactionRepo,
  idGenerator,
  transactionManager,
);
const verifyPaymentUseCase = new VerifyPaymentUseCase(
  paymentOrderRepo,
  paymentGateway,
  fulfillPaymentOrderUseCase,
);
const handleRazorpayWebhookUseCase = new HandleRazorpayWebhookUseCase(
  paymentGateway,
  paymentOrderRepo,
  fulfillPaymentOrderUseCase,
);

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
export const getCreditTransactionsController = new GetCreditTransactionsController(
  getCreditTransactionsUseCase,
);
export const getAdminCreditTransactionsController = new GetAdminCreditTransactionsController(
  getAdminCreditTransactionsUseCase,
);
export const getCreditPacksController = new GetCreditPacksController(getCreditPacksUseCase);
export const createPaymentOrderController = new CreatePaymentOrderController(
  createPaymentOrderUseCase,
);
export const verifyPaymentController = new VerifyPaymentController(verifyPaymentUseCase);
export const handleRazorpayWebhookController = new HandleRazorpayWebhookController(
  handleRazorpayWebhookUseCase,
);

export { grantSignupBonusUseCase } from './credit.services';
