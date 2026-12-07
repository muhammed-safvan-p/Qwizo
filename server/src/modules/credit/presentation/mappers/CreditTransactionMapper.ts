import type { CreditTransactionResponseDto } from '../../application/dtos/CreditTransactionResponseDto';
import type { CreditTransaction } from '../../domain/entities/CreditTransaction';

export class CreditTransactionMapper {
  static toResponse(transaction: CreditTransaction): CreditTransactionResponseDto {
    return {
      id: transaction.id,
      userId: transaction.userId,
      paymentOrderId: transaction.paymentOrderId,
      activityKey: transaction.activityKey,
      amount: transaction.amount,
      status: transaction.status,
      type: transaction.type,
      description: transaction.description,
      balanceAfter: transaction.balanceAfter,
      createdBy: transaction.createdBy,
      createdAt: transaction.createdAt.toISOString(),
      updatedAt: transaction.updatedAt.toISOString(),
    };
  }

  static toResponseList(transactions: CreditTransaction[]): CreditTransactionResponseDto[] {
    return transactions.map((transaction) => this.toResponse(transaction));
  }
}
