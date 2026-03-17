import { CartType } from "../entities";
import { CartQueryTypes, Result } from "../models";
import { IEntityBaseRepository } from "./EntityBaseRepository";

export interface IPromotionRepository extends IEntityBaseRepository {
  addGiftItems: (
    cartId: string,
    ids: Array<string>,
    userId?: string,
    cartName?: string,
    storeId?: string,
    fulfillmentCenterId?: string,
    currencyCode?: string,
    cultureName?: string,
    cartType?: string,
    type?: CartQueryTypes
  ) => Promise<Result<CartType>>;

  rejectGiftItems: (
    cartId: string,
    ids: Array<string>,
    userId?: string,
    cartName?: string,
    storeId?: string,
    fulfillmentCenterId?: string,
    currencyCode?: string,
    cultureName?: string,
    cartType?: string,
    type?: CartQueryTypes
  ) => Promise<Result<CartType>>;
}
