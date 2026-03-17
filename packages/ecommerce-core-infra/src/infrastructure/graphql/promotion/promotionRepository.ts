import { IRepositories, Models, Entities } from "../../../g-domain";
import { IDomainConfiguration } from "../../../common";
import {
  addGiftItemsMutationDocument,
  rejectGiftItemsMutationDocument,
} from "./documents";

export class PromotionRepository
  extends IRepositories.IEntityBaseRepository
  implements IRepositories.IPromotionRepository
{
  constructor(
    context: IRepositories.IClient,
    storeId?: string,
    catalogId?: string,
    cultureName?: string,
    currencyCode?: string,
    userId?: string,
    apiKey?: string,
    domainConfig?: IDomainConfiguration
  ) {
    super(
      context,
      storeId,
      catalogId,
      cultureName,
      currencyCode,
      userId,
      apiKey,
      domainConfig
    );
  }
  addGiftItems = (
    cartId: string,
    ids: Array<string>,
    userId?: string,
    cartName?: string,
    storeId?: string,
    fulfillmentCenterId?: string,
    currencyCode?: string,
    cultureName?: string,
    cartType?: string,
    type: Models.CartQueryTypes = "short"
  ): Promise<Models.Result<Entities.CartType>> => {
    return this._context
      .post<
        Required<Pick<Entities.Mutations, "addGiftItems">>,
        Entities.InputChangeOrderStatusType
      >({
        mutation: addGiftItemsMutationDocument(type),
        variables: {
          command: {
            cartId,
            ids,
            userId: userId ?? this.userId,
            cartName,
            storeId: storeId ?? this.userId,
            fulfillmentCenterId,
            currencyCode: currencyCode ?? this.currencyCode,
            cultureName: cultureName ?? this.cultureName,
            cartType,
          },
        },
      })
      .then((result) => {
        if (result.error) {
          return {
            error: {
              code: "PromotionRepository.addGiftItems",
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.CartType>;
        } else {
          return {
            data: result.data?.addGiftItems,
          } as Models.Result<Entities.CartType>;
        }
      });
  };

  rejectGiftItems = (
    cartId: string,
    ids: Array<string>,
    userId?: string,
    cartName?: string,
    storeId?: string,
    fulfillmentCenterId?: string,
    currencyCode?: string,
    cultureName?: string,
    cartType?: string,
    type: Models.CartQueryTypes = "short"
  ): Promise<Models.Result<Entities.CartType>> => {
    return this._context
      .post<
        Required<Pick<Entities.Mutations, "rejectGiftItems">>,
        Entities.InputChangeOrderStatusType
      >({
        mutation: rejectGiftItemsMutationDocument(type),
        variables: {
          command: {
            cartId,
            ids,
            userId: userId ?? this.userId,
            cartName,
            storeId: storeId ?? this.userId,
            fulfillmentCenterId,
            currencyCode: currencyCode ?? this.currencyCode,
            cultureName: cultureName ?? this.cultureName,
            cartType,
          },
        },
      })
      .then((result) => {
        if (result.error) {
          return {
            error: {
              code: "PromotionRepository.rejectGiftItems",
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.CartType>;
        } else {
          return {
            data: result.data?.rejectGiftItems,
          } as Models.Result<Entities.CartType>;
        }
      });
  };
}
