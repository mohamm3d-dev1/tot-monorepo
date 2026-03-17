import { IRepositories } from '../../domain';
import { IBaseService } from '.';
import { Result } from './Result';
import { DTO, Models } from '../types';

export abstract class IPromotionService extends IBaseService<IRepositories.IPromotionRepository> {
  abstract searchPromotions(
    filter: Models.SearchPromotionFilterInputs,
  ): Promise<Result<DTO.ISearchableDTO<Array<DTO.IPromotionDTO>> | undefined>>;

  abstract getPromotion(promotionId: string): Promise<Result<DTO.IPromotionDTO>>;

  abstract newPromotion(): Promise<Result<DTO.IPromotionDTO>>;

  abstract createPromotion(promotion: DTO.IPromotionDTO): Promise<Result<DTO.IPromotionDTO>>;

  abstract updatePromotion(promotion: DTO.IPromotionDTO): Promise<Result<boolean>>;

  abstract removePromotion(promotionId: string): Promise<Result<boolean>>;

  /* Coupon */
  abstract searchPromotionsCoupons(
    filter: Models.SearchPromotionsCouponsFilterInputs,
  ): Promise<Result<DTO.ISearchableDTO<Array<DTO.IPromotionsCouponDTO>> | undefined>>;

  abstract getPromotionsCoupon(promotionsCouponId: string): Promise<Result<DTO.IPromotionsCouponDTO>>;

  abstract createPromotionsCoupon(promotionsCoupon: DTO.IPromotionsCouponDTO): Promise<Result<boolean>>;

  abstract removePromotionsCoupon(promotionsCouponId: string): Promise<Result<boolean>>;
}
