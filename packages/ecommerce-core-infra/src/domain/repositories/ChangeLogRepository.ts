import { OperationLog, SearchableEntity } from '../entities';
import { Result, SearchChangeLogFilterInputs } from '../models';
import { IEntityBaseRepository } from './EntityBaseRepository';

export interface IChangeLogRepository extends IEntityBaseRepository {
  searchChangeLogs: (filter: SearchChangeLogFilterInputs) => Promise<Result<SearchableEntity<Array<OperationLog>>>>;
}
