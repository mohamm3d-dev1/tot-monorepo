import { IAuditableDTO } from './AuditableDTO';

/**
 *
 * @export
 * @interface IPromotionsCouponDTO
 */
export interface IPromotionsCouponDTO extends IAuditableDTO {
  /**
   *
   * @type {number}
   * @memberof IPromotionsCouponDTO
   */
  maxUsesNumber?: number;
  /**
   *
   * @type {number}
   * @memberof IPromotionsCouponDTO
   */
  maxUsesPerUser?: number;
  /**
   *
   * @type {Date}
   * @memberof IPromotionsCouponDTO
   */
  expirationDate?: Date;
  /**
   *
   * @type {string}
   * @memberof IPromotionsCouponDTO
   */
  code?: string;
  /**
   *
   * @type {string}
   * @memberof IPromotionsCouponDTO
   */
  promotionId?: string;
  /**
   *
   * @type {number}
   * @memberof IPromotionsCouponDTO
   */
  totalUsesCount?: number;
  /**
   *
   * @type {string}
   * @memberof IPromotionsCouponDTO
   */
  outerId?: string;
  /**
   *
   * @type {string}
   * @memberof IPromotionsCouponDTO
   */
  memberId?: string;
  /**
   *
   * @type {string}
   * @memberof IPromotionsCouponDTO
   */
  id?: string;
}
