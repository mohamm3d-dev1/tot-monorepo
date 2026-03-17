import { IRepositories } from '../../g-domain';
import { DTO } from '../types';
import { IBaseService } from './BaseService';
import { Result } from './Result';

export abstract class ICouponService extends IBaseService<IRepositories.ICouponRepository> {
  abstract addCoupon(type: 'short' | 'full', couponCode: string, cartId?: string): Promise<Result<DTO.ICartDTO>>;
  abstract removeCoupon(type: 'short' | 'full', couponCode: string, cartId?: string): Promise<Result<DTO.ICartDTO>>;
  abstract validateCoupon(coupon: string, cartId?: string): Promise<Result<DTO.IValidateCouponDTO>>;
}
