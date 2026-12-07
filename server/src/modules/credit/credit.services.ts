import { userCreditStore } from '../authentication/authentication.services';
import { GrantSignupBonusUseCase } from './application/use-cases/GrantSignupBonusUseCase';
import { MongoCreditConfigRepository } from './infrastructure/repositories/MongoCreditConfigRepository';
import { MongoCreditTransactionRepository } from './infrastructure/repositories/MongoCreditTransactionRepository';
import { MongoCreditWalletRepository } from './infrastructure/repositories/MongoCreditWalletRepository';
import { MongoTransactionManager } from './infrastructure/services/MongoTransactionManager';
import { UuidGenerator } from './infrastructure/services/UuidGenerator';

const creditConfigRepo = new MongoCreditConfigRepository();
const creditTransactionRepo = new MongoCreditTransactionRepository();
const creditWalletRepo = new MongoCreditWalletRepository(userCreditStore);
const idGenerator = new UuidGenerator();
const transactionManager = new MongoTransactionManager();

export const grantSignupBonusUseCase = new GrantSignupBonusUseCase(
  creditConfigRepo,
  creditWalletRepo,
  creditTransactionRepo,
  idGenerator,
  transactionManager,
);
