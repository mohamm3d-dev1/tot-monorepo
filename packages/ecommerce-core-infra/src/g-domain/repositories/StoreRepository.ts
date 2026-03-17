import {
  Store
} from '../entities';
import { Result } from '../models';
import { IEntityBaseRepository } from './EntityBaseRepository';

export interface IStoreRepository extends IEntityBaseRepository {
  getStoreInfo: () => Promise<Result<Store>>;
}
