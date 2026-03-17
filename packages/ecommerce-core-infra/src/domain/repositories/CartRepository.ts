import { Cart, SearchableEntity } from '../entities';
import { Result, SearchCartFilterInputs } from '../models';
import { IEntityBaseRepository } from './EntityBaseRepository';

export interface ICartRepository extends IEntityBaseRepository {
  searchCarts: (filter: SearchCartFilterInputs) => Promise<Result<SearchableEntity<Array<Cart>> | undefined>>;
  getCartDetails: (id: string) => Promise<Result<Cart>>;
}
