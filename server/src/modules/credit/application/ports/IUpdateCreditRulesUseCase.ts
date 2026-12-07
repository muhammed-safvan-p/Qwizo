import type { IUseCase } from '../../../../shared/application/IUseCase';
import type {
  UpdateCreditRulesInputDto,
  UpdateCreditRulesOutputDto,
} from '../dtos/UpdateCreditRulesDto';

export type IUpdateCreditRulesUseCase = IUseCase<
  UpdateCreditRulesInputDto,
  UpdateCreditRulesOutputDto
>;
