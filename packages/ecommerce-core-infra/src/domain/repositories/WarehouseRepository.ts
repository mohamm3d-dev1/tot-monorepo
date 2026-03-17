import { FulfillmentCenter, ProductFulfillmentCenter, SearchableEntity } from '../entities';
import { Result, SearchWarehouseFilterInputs } from '../models';
import { IEntityBaseRepository } from './EntityBaseRepository';

export interface IWarehouseRepository extends IEntityBaseRepository {
  searchWarehouses: (
    filter: SearchWarehouseFilterInputs,
  ) => Promise<Result<SearchableEntity<Array<FulfillmentCenter>> | undefined>>;

  addWarehouse: (data: Partial<FulfillmentCenter>) => Promise<Result<FulfillmentCenter | undefined>>;

  updateWarehouse: (data: Partial<FulfillmentCenter>) => Promise<Result<FulfillmentCenter | undefined>>;

  deleteWarehouse: (id: string) => Promise<Result<boolean>>;

  getWarehouse: (id: string) => Promise<Result<FulfillmentCenter>>;

  getProductFulfillmentCenters: (productId: string) => Promise<Result<Array<ProductFulfillmentCenter>>>;

  manageProductFulfillmentCenter: (
    productId: string,
    data: Partial<ProductFulfillmentCenter>,
  ) => Promise<Result<ProductFulfillmentCenter>>;
}
