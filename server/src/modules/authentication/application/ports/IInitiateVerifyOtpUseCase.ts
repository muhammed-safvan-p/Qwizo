import type { IUseCase } from '../../../../shared/application/IUseCase';
import type { InitiateVerifyOtpInput, IntiateVerifyOtpOutput } from '../dtos/InitiateVerifyOtpDto';

export type IInitiateVerifyOtpUseCase = IUseCase<InitiateVerifyOtpInput, IntiateVerifyOtpOutput>;
