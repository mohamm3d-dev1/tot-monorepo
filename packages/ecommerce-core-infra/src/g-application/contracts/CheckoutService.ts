import { IRepositories } from '../../g-domain';
import { IBaseService } from '.';
import { Result } from './Result';
import { Models } from '../types';

export abstract class ICheckoutService extends IBaseService<IRepositories.ICartRepository> {
  protected defaultCartName = 'DefaultCart';
  protected cartType = 'shopping-cart';

  abstract checkout(
    checks?: Models.ICheckoutProcess | Array<Models.ICheckoutProcess>,
    selectedInventory?: { id?: string; name?: string },
    userId?: string,
  ): Promise<Result<boolean>>;
}
