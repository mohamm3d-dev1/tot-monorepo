import { Order, SearchableEntity } from '../entities';
import { Result, SearchOrderFilterInputs } from '../models';
import { IEntityBaseRepository } from './EntityBaseRepository';

export interface IOrderRepository extends IEntityBaseRepository {
  searchOrders: (filter: SearchOrderFilterInputs) => Promise<Result<SearchableEntity<Array<Order>> | undefined>>;

  updateOrder: (data: Partial<Order>) => Promise<Result<boolean>>;

  deleteOrder: (id: string) => Promise<Result<boolean>>;

  recalculateOrder: (data: Partial<Order>) => Promise<Result<Order>>;

  getOrder: (id: string) => Promise<Result<Order>>;
}
