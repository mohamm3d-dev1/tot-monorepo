import { Return, SearchableEntity } from '../entities';
import { Result, SearchReturnsFilterInputs } from '../models';
import { IEntityBaseRepository } from './EntityBaseRepository';

export interface IReturnRepository extends IEntityBaseRepository {
  searchReturns: (filter: SearchReturnsFilterInputs) => Promise<Result<SearchableEntity<Array<Return>> | undefined>>;
}
