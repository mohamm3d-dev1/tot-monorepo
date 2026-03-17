import { IPromotionService, Result } from "../contracts";
import { Utils } from "../common";
import { ICartDTO } from "../DTO";
import { CartQueryTypes } from "../models";
import { Contracts, DTO } from "../types";

export class PromotionServices extends IPromotionService {
  protected setContext() {
    this._context = new this._repos.PromotionRepository(
      this._client,
      this._configurations.selectedStoreId,
      this._configurations.selectedCatalogId,
      Utils.convertEnumToStr(this._configurations.defaultCultureName),
      Utils.convertEnumToStr(this._configurations.defaultCurrency),
      this._configurations.user?.id
    );
  }
  async addGiftItems(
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
  ): Promise<Result<ICartDTO>> {
    return this._context
      .addGiftItems(
        cartId,
        ids,
        userId,
        cartName,
        storeId,
        fulfillmentCenterId,
        currencyCode,
        cultureName,
        cartType,
        type
      )
      .then((result) => {
        if (result.error) {
          return {
            error: {
              code: "PromotionServices.addGiftItems",
              message: result.error?.message,
              trace: [result.error],
            },
          } as Contracts.Result<DTO.ICartDTO>;
        } else {
          const fulfillmentCenter =
            this._configurations.user?.fulfillmentCenter;
          const data = Utils.mapRepositoryCartTypeToApplicationCartDTO(
            result.data,
            fulfillmentCenterId ?? fulfillmentCenter?.id
          );
          return { data } as Contracts.Result<DTO.ICartDTO>;
        }
      });
  }
  async rejectGiftItems(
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
  ): Promise<Result<ICartDTO>> {
    return this._context
      .rejectGiftItems(
        cartId,
        ids,
        userId,
        cartName,
        storeId,
        fulfillmentCenterId,
        currencyCode,
        cultureName,
        cartType,
        type
      )
      .then((result) => {
        if (result.error) {
          return {
            error: {
              code: "PromotionServices.rejectGiftItems",
              message: result.error?.message,
              trace: [result.error],
            },
          } as Contracts.Result<DTO.ICartDTO>;
        } else {
          const fulfillmentCenter =
            this._configurations.user?.fulfillmentCenter;
          const data = Utils.mapRepositoryCartTypeToApplicationCartDTO(
            result.data,
            fulfillmentCenterId ?? fulfillmentCenter?.id
          );
          return { data } as Contracts.Result<DTO.ICartDTO>;
        }
      });
  }
}
