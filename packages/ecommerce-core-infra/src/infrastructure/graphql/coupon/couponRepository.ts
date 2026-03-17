import { IRepositories, Models, Entities } from '../../../g-domain';
import { addCouponDocument, removeCouponDocument, VALIDATE_COUPON_DOCUMENT } from './documents';

export class CouponRepository extends IRepositories.IEntityBaseRepository implements IRepositories.ICouponRepository {
  constructor(
    context: IRepositories.IClient,
    storeId?: string,
    cultureName?: string,
    userId?: string,
    currencyCode?: string,
    catalogId?: string,
  ) {
    super(context, storeId, cultureName, userId, currencyCode, catalogId);
  }

  addCoupon = (
    type: 'short' | 'full',
    couponCode: string,
    cartId?: string,
  ): Promise<Models.Result<Entities.CartType>> => {
    const mutationDocument = addCouponDocument(type);
    return this._context
      .post<Required<Pick<Entities.Mutations, 'addCoupon'>>, Entities.InputAddCouponType>({
        mutation: mutationDocument,
        variables: {
          command: { cartId, couponCode, storeId: this.storeId, userId: this.userId },
        },
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CouponRepository.addCoupon',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.CartType>;
        } else {
          return {
            data: result.data.addCoupon,
          } as Models.Result<Entities.CartType>;
        }
      });
  };

  removeCoupon = (
    type: 'short' | 'full',
    couponCode: string,
    cartId?: string,
  ): Promise<Models.Result<Entities.CartType>> => {
    const mutationDocument = removeCouponDocument(type);
    return this._context
      .post<Required<Pick<Entities.Mutations, 'removeCoupon'>>, Entities.InputAddCouponType>({
        mutation: mutationDocument,
        variables: {
          command: { cartId, couponCode, storeId: this.storeId, userId: this.userId },
        },
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CouponRepository.removeCoupon',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.CartType>;
        } else {
          return {
            data: result.data.removeCoupon,
          } as Models.Result<Entities.CartType>;
        }
      });
  };

  validateCoupon = (coupon: string, cartId?: string): Promise<Models.Result<Entities.ValidateCouponMutation>> => {
    return this._context
      .post<Required<Pick<Entities.Mutations, 'validateCoupon'>>, Entities.ValidateCouponMutationVariables>({
        mutation: VALIDATE_COUPON_DOCUMENT,
        variables: {
          command: {
            cartId,
            coupon,
            userId: this.userId,
            storeId: this.storeId,
          },
        },
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CouponRepository.validateCoupon',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.ValidateCouponMutation>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.ValidateCouponMutation>;
        }
      });
  };
}
