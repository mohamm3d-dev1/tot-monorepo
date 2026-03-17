import { Entities } from '../index';
import { Result } from '../models';
import { IEntityBaseRepository } from './EntityBaseRepository';

export interface IMenuRepository extends IEntityBaseRepository {
  getMenus: (keyword?: string) => Promise<Result<Partial<Array<Entities.MenuLinkListType>>>>;
}
