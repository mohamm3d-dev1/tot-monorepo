import { AuditableEntity } from './AuditableEntity';

/**
 *
 * @export
 * @interface PromotionsCoupon
 */
export type PromotionsCoupon = AuditableEntity & {
  /**
   *
   * @type {number}
   * @memberof PromotionsCoupon
   */
  maxUsesNumber?: number;
  /**
   *
   * @type {number}
   * @memberof PromotionsCoupon
   */
  maxUsesPerUser?: number;
  /**
   *
   * @type {Date}
   * @memberof PromotionsCoupon
   */
  expirationDate?: Date;
  /**
   *
   * @type {string}
   * @memberof PromotionsCoupon
   */
  code?: string;
  /**
   *
   * @type {string}
   * @memberof PromotionsCoupon
   */
  promotionId?: string;
  /**
   *
   * @type {number}
   * @memberof PromotionsCoupon
   */
  totalUsesCount?: number;
  /**
   *
   * @type {string}
   * @memberof PromotionsCoupon
   */
  outerId?: string;
  /**
   *
   * @type {string}
   * @memberof PromotionsCoupon
   */
  memberId?: string;
  /**
   *
   * @type {string}
   * @memberof PromotionsCoupon
   */
  id?: string;
};
