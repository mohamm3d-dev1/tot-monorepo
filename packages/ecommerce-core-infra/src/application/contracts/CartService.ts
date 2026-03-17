import { IRepositories } from '../../domain';
import { IBaseService } from '.';
import { Result } from './Result';
import { DTO, Models } from '../types';

export abstract class ICartService extends IBaseService<IRepositories.ICartRepository> {
  abstract searchCarts(
    filter: Models.SearchCartFilterInputs,
  ): Promise<Result<DTO.ISearchableDTO<Array<DTO.ICartDTO>> | undefined>>;

  abstract searchWishlists(
    filter: Omit<Models.SearchCartFilterInputs, 'type'>,
  ): Promise<Result<DTO.ISearchableDTO<Array<DTO.ICartDTO>> | undefined>>;

  abstract getCart(cartId: string): Promise<Result<DTO.ICartDTO | undefined>>;

  abstract getWishlist(wishlistId: string): Promise<Result<DTO.ICartDTO | undefined>>;
}
