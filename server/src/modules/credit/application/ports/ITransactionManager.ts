export interface ITransactionContext {
  readonly __brand?: unique symbol;
}

export interface ITransactionManager {
  runInTransaction<T>(work: (context: ITransactionContext) => Promise<T>): Promise<T>;
}
