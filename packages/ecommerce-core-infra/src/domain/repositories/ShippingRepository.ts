import { ShippingMethod } from '../entities';
import { Result } from '../models';
import { IEntityBaseRepository } from './EntityBaseRepository';

export interface IShippingRepository extends IEntityBaseRepository {
  getShippingMethods: () => Promise<Result<Array<ShippingMethod>>>;
}
