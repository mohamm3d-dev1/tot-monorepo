import { Contracts, DTO } from '../types';
import { IRepositories } from '../../g-domain';

export interface ICheckoutProcess {
  isValid: (
    cart: DTO.ICartDTO,
    lang?: 'ar' | 'en',
    selectedInventory?: { id?: string; name?: string },
    context?: IRepositories.ICartRepository,
  ) => Promise<Contracts.Result<boolean>>;
}
