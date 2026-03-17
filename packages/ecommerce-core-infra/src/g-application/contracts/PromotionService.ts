import { IRepositories } from "../../g-domain";
import { IBaseService } from ".";
import { Result } from "./Result";
import { DTO, Models } from "../types";
import { CartQueryTypes } from "../models";

export abstract class IPromotionService extends IBaseService<IRepositories.IPromotionRepository> {
  abstract addGiftItems(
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
  ): Promise<Result<DTO.ICartDTO>>;
  abstract rejectGiftItems(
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
  ): Promise<Result<DTO.ICartDTO>>;
}
