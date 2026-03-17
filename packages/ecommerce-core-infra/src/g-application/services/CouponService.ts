import { Utils } from '../common';
import { ICouponService, Result } from '../contracts';
import { Contracts, DTO } from '../types';
export class CouponService extends ICouponService {
  protected setContext() {
    this._context = new this._repos.CouponRepository(
      this._client,
      this._configurations.selectedStoreId,
      this._configurations.selectedCatalogId,
      Utils.convertEnumToStr(this._configurations.defaultCultureName),
      Utils.convertEnumToStr(this._configurations.defaultCurrency),
      this._configurations.user?.id,
    );
  }
  addCoupon(type: 'short' | 'full' = 'short', couponCode: string, cartId?: string): Promise<Result<DTO.ICartDTO>> {
    return this._context.addCoupon(type, couponCode, cartId).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'CouponService.addCoupon',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ICartDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ICartDTO>;
      }
    });
  }
  removeCoupon(type: 'short' | 'full' = 'short', couponCode: string, cartId?: string): Promise<Result<DTO.ICartDTO>> {
    return this._context.removeCoupon(type, couponCode, cartId).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'CouponService.removeCoupon',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ICartDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ICartDTO>;
      }
    });
  }
  validateCoupon(coupon: string, cartId?: string): Promise<Result<DTO.IValidateCouponDTO>> {
    return this._context.validateCoupon(coupon, cartId).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'CouponService.validateCoupon',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IValidateCouponDTO>;
      } else {
        return {
          data: result.data,
        } as Contracts.Result<DTO.IValidateCouponDTO>;
      }
    });
  }
}
