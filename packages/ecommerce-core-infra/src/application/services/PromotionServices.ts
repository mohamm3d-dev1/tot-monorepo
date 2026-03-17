import _ from 'lodash';

import { IPromotionService } from '../contracts';
import { Utils } from '../common';
import { Contracts, DTO, Models } from '../types';

export class PromotionServices extends IPromotionService {
  protected setContext() {
    this._context = new this._repos.PromotionRepository(
      this._client,
      this._configurations.selectedStoreId,
      this._configurations.selectedCatalogId,
      Utils.convertEnumToStr(this._configurations.defaultCultureName),
      Utils.convertEnumToStr(this._configurations.defaultCurrency),
      this._configurations.user?.id,
    );
  }

  searchPromotions(
    filter: Models.SearchPromotionFilterInputs,
  ): Promise<Contracts.Result<DTO.ISearchableDTO<Array<DTO.IPromotionDTO>> | undefined>> {
    return this._context.searchPromotions(filter).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'PromotionServices.searchPromotions',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IPromotionDTO>> | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IPromotionDTO>> | undefined>;
      }
    });
  }

  getPromotion(promotionId: string): Promise<Contracts.Result<DTO.IPromotionDTO>> {
    return this._context.getPromotion(promotionId).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'PromotionServices.getPromotion',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IPromotionDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IPromotionDTO>;
      }
    });
  }

  newPromotion(): Promise<Contracts.Result<DTO.IPromotionDTO>> {
    return this._context.newPromotion().then(result => {
      if (result.error) {
        return {
          error: {
            code: 'PromotionServices.newPromotion',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IPromotionDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IPromotionDTO>;
      }
    });
  }
  createPromotion(promotion: DTO.IPromotionDTO): Promise<Contracts.Result<DTO.IPromotionDTO>> {
    return this._context.createPromotion(promotion).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'PromotionServices.createPromotion',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IPromotionDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IPromotionDTO>;
      }
    });
  }

  updatePromotion(promotion: DTO.IPromotionDTO): Promise<Contracts.Result<boolean>> {
    return this._context.updatePromotion(promotion).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'PromotionServices.updatePromotion',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }

  removePromotion(promotionId: string): Promise<Contracts.Result<boolean>> {
    return this._context.removePromotion(promotionId).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'PromotionServices.removePromotion',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }

  /* Coupon */
  searchPromotionsCoupons(
    filter: Models.SearchPromotionsCouponsFilterInputs,
  ): Promise<Contracts.Result<DTO.ISearchableDTO<Array<DTO.IPromotionsCouponDTO>> | undefined>> {
    return this._context.searchPromotionsCoupons(filter).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'PromotionServices.searchPromotionsCoupons',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IPromotionsCouponDTO>> | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<
          DTO.ISearchableDTO<Array<DTO.IPromotionsCouponDTO>> | undefined
        >;
      }
    });
  }

  getPromotionsCoupon(promotionsCouponId: string): Promise<Contracts.Result<DTO.IPromotionsCouponDTO>> {
    return this._context.getPromotionsCoupon(promotionsCouponId).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'PromotionServices.getPromotionsCoupon',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IPromotionsCouponDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IPromotionsCouponDTO>;
      }
    });
  }

  createPromotionsCoupon(promotionsCoupon: DTO.IPromotionsCouponDTO): Promise<Contracts.Result<boolean>> {
    return this._context.createPromotionsCoupon(promotionsCoupon).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'PromotionServices.createPromotionsCoupon',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }

  removePromotionsCoupon(promotionsCouponId: string): Promise<Contracts.Result<boolean>> {
    return this._context.removePromotionsCoupon(promotionsCouponId).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'PromotionServices.removePromotionsCoupon',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }
}
