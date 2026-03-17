import { Store, SearchableEntity } from '../entities';
import { Result, SearchStoreFilterInputs } from '../models';
import { IEntityBaseRepository } from './EntityBaseRepository';

export interface IStoreRepository extends IEntityBaseRepository {
  searchStores: (filter: SearchStoreFilterInputs) => Promise<Result<SearchableEntity<Array<Store>> | undefined>>;
  getStore: (id: string) => Promise<Result<Store> | undefined>;
}
