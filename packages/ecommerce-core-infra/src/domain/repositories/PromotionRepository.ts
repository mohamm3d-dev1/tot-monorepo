import { Promotion, PromotionsCoupon, SearchableEntity } from '../entities';
import { Result, SearchPromotionFilterInputs, SearchPromotionsCouponsFilterInputs } from '../models';
import { IEntityBaseRepository } from './EntityBaseRepository';

export interface IPromotionRepository extends IEntityBaseRepository {
  searchPromotions: (
    filter: SearchPromotionFilterInputs,
  ) => Promise<Result<SearchableEntity<Array<Promotion>> | undefined>>;

  getPromotion: (promotionId: string) => Promise<Result<Promotion>>;

  newPromotion: () => Promise<Result<Promotion>>;

  createPromotion: (promotion: Promotion) => Promise<Result<Promotion>>;

  updatePromotion: (promotion: Promotion) => Promise<Result<boolean>>;

  removePromotion: (promotionId: string) => Promise<Result<boolean>>;

  searchPromotionsCoupons: (
    filter: SearchPromotionsCouponsFilterInputs,
  ) => Promise<Result<SearchableEntity<Array<PromotionsCoupon>> | undefined>>;

  getPromotionsCoupon: (promotionsCouponId: string) => Promise<Result<PromotionsCoupon>>;

  createPromotionsCoupon: (promotionsCoupon: PromotionsCoupon) => Promise<Result<boolean>>;

  removePromotionsCoupon: (promotionsCouponId: string) => Promise<Result<boolean>>;
}
