import type { IUseCase } from '../../../../shared/application/IUseCase';
import type {
  InitiateRegistrationInput,
  InitiateRegistrationOutput,
} from '../dtos/InitiateRegistrationDto';

export type IInitiateRegistrationUseCase = IUseCase<
  InitiateRegistrationInput,
  InitiateRegistrationOutput
>;
