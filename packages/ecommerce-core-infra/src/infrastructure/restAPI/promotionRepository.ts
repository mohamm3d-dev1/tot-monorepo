import { IRepositories, Models, Entities, Common } from '../../domain';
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
  ) {
    super(context, storeId, catalogId, cultureName, currencyCode, userId);
  }

  searchPromotions = (
    filter: Models.SearchPromotionFilterInputs,
  ): Promise<Models.Result<Entities.SearchableEntity<Array<Entities.Promotion>> | undefined>> => {
    return this._context
      .post<Array<Entities.SearchableEntity<Array<Entities.Promotion>>> | undefined>({
        segmentPath: this.apiEndpoints.promotions.list,
        data: filter,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'PromotionRepository.searchPromotions',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.SearchableEntity<Array<Entities.Promotion>> | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.SearchableEntity<Array<Entities.Promotion>> | undefined>;
        }
      });
  };

  getPromotion = (promotionId: string): Promise<Models.Result<Entities.Promotion>> => {
    return this._context
      .get<Entities.Promotion>({
        segmentPath: this.apiEndpoints.promotions.details.replace(':id', promotionId),
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'PromotionRepository.getPromotion',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Promotion>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.Promotion>;
        }
      });
  };

  newPromotion = (): Promise<Models.Result<Entities.Promotion>> => {
    return this._context
      .get<Entities.Promotion>({
        segmentPath: this.apiEndpoints.promotions.new,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'PromotionRepository.newPromotion',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Promotion>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.Promotion>;
        }
      });
  };

  createPromotion = (promotion: Entities.Promotion): Promise<Models.Result<Entities.Promotion>> => {
    return this._context
      .post<Entities.Promotion>({
        segmentPath: this.apiEndpoints.promotions.create,
        data: promotion,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'PromotionRepository.createPromotion',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Promotion>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.Promotion>;
        }
      });
  };

  updatePromotion = (promotion: Entities.Promotion): Promise<Models.Result<boolean>> => {
    return this._context
      .put<Entities.Promotion>({
        segmentPath: this.apiEndpoints.promotions.update,
        data: promotion,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'PromotionRepository.updatePromotion',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<boolean>;
        } else {
          return {
            data: !!result.data,
          } as Models.Result<boolean>;
        }
      });
  };

  removePromotion = (promotionId: string): Promise<Models.Result<boolean>> => {
    return this._context
      .delete<Entities.Promotion>({
        segmentPath: `${this.apiEndpoints.promotions.delete}${Common.generateQueryString({ ids: promotionId })}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'PromotionRepository.removePromotion',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<boolean>;
        } else {
          return {
            data: !!result.data,
          } as Models.Result<boolean>;
        }
      });
  };

  /* Coupons */
  searchPromotionsCoupons = (
    filter: Models.SearchPromotionsCouponsFilterInputs,
  ): Promise<Models.Result<Entities.SearchableEntity<Array<Entities.PromotionsCoupon>> | undefined>> => {
    return this._context
      .post<Array<Entities.SearchableEntity<Array<Entities.PromotionsCoupon>>> | undefined>({
        segmentPath: this.apiEndpoints.coupons.list,
        data: filter,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'PromotionRepository.searchPromotionsCoupons',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.SearchableEntity<Array<Entities.PromotionsCoupon>> | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.SearchableEntity<Array<Entities.PromotionsCoupon>> | undefined>;
        }
      });
  };

  getPromotionsCoupon = (promotionsCoupon: string): Promise<Models.Result<Entities.PromotionsCoupon>> => {
    return this._context
      .get<Entities.PromotionsCoupon>({
        segmentPath: this.apiEndpoints.coupons.details.replace(':id', promotionsCoupon),
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'PromotionRepository.getPromotionsCoupon',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.PromotionsCoupon>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.PromotionsCoupon>;
        }
      });
  };

  createPromotionsCoupon = (promotionsCoupon: Entities.PromotionsCoupon): Promise<Models.Result<boolean>> => {
    return this._context
      .post<Entities.PromotionsCoupon>({
        segmentPath: this.apiEndpoints.coupons.add,
        data: [promotionsCoupon],
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'PromotionRepository.createPromotionsCoupon',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<boolean>;
        } else {
          return {
            data: result.status,
          } as Models.Result<boolean>;
        }
      });
  };

  removePromotionsCoupon = (promotionsCouponId: string): Promise<Models.Result<boolean>> => {
    return this._context
      .delete<Entities.PromotionsCoupon>({
        segmentPath: `${this.apiEndpoints.coupons.delete}${Common.generateQueryString({ ids: promotionsCouponId })}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'PromotionRepository.removePromotionsCoupon',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<boolean>;
        } else {
          return {
            data: !!result.data,
          } as Models.Result<boolean>;
        }
      });
  };
}
