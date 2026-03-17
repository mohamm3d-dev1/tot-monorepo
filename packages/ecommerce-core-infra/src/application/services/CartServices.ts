import _ from 'lodash';

import { ICartService } from '../contracts';
import { Utils } from '../common';
import { Contracts, DTO } from '../types';
import { SearchCartFilterInputs } from '../models';

export class CartServices extends ICartService {
  protected setContext() {
    this._context = new this._repos.CartRepository(
      this._client,
      this._configurations.selectedStoreId,
      this._configurations.selectedCatalogId,
      Utils.convertEnumToStr(this._configurations.defaultCultureName),
      Utils.convertEnumToStr(this._configurations.defaultCurrency),
      this._configurations.user?.id,
    );
  }

  searchCarts(
    filter: SearchCartFilterInputs,
  ): Promise<Contracts.Result<DTO.ISearchableDTO<Array<DTO.ICartDTO>> | undefined>> {
    return this._context.searchCarts(filter).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'CartServices.searchCarts',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.ICartDTO>> | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.ICartDTO>> | undefined>;
      }
    });
  }

  searchWishlists(
    filter: Omit<SearchCartFilterInputs, 'type'>,
  ): Promise<Contracts.Result<DTO.ISearchableDTO<Array<DTO.ICartDTO>> | undefined>> {
    return this._context.searchCarts({ ...filter, type: 'Wishlist' }).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'CartServices.searchWishlists',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.ICartDTO>> | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.ICartDTO>> | undefined>;
      }
    });
  }

  getCart(cartId: string): Promise<Contracts.Result<DTO.ICartDTO | undefined>> {
    return this._context.getCartDetails(cartId).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'CartServices.getCart',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ICartDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ICartDTO | undefined>;
      }
    });
  }

  getWishlist(cartId: string): Promise<Contracts.Result<DTO.ICartDTO | undefined>> {
    return this._context.getCartDetails(cartId).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'CartServices.getWishlist',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ICartDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ICartDTO | undefined>;
      }
    });
  }
}
