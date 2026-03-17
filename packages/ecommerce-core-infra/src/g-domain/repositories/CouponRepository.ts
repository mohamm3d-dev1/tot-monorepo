import { Entities } from '../index';
import { Result } from '../models';
import { IEntityBaseRepository } from './EntityBaseRepository';

export interface ICouponRepository extends IEntityBaseRepository {
  addCoupon: (type: 'short' | 'full', couponCode: string, cartId?: string) => Promise<Result<Entities.CartType>>;

  removeCoupon: (type: 'short' | 'full', couponCode: string, cartId?: string) => Promise<Result<Entities.CartType>>;

  validateCoupon: (coupon: string, cartId?: string) => Promise<Result<Entities.ValidateCouponMutation>>;
}
