import { AuditableEntity } from './AuditableEntity';
import { ConditionTree } from './ConditionTree';

/**
 *
 * @export
 * @interface Promotion
 */
export type Promotion = AuditableEntity & {
  /**
   *
   * @type {boolean}
   * @memberof Promotion
   */
  isAllowCombiningWithSelf?: boolean;
  /**
   *
   * @type {PromotionConditionAndRewardTree}
   * @memberof Promotion
   */
  dynamicExpression?: ConditionTree;
  /**
   *
   * @type {string}
   * @memberof Promotion
   */
  store?: string | null;
  /**
   *
   * @type {Array<string>}
   * @memberof Promotion
   */
  storeIds?: Array<string> | null;
  /**
   *
   * @type {string}
   * @memberof Promotion
   */
  name?: string;
  /**
   *
   * @type {string}
   * @memberof Promotion
   */
  type?: string;
  /**
   *
   * @type {boolean}
   * @memberof Promotion
   */
  isActive?: boolean;
  /**
   *
   * @type {number}
   * @memberof Promotion
   */
  priority?: number;
  /**
   *
   * @type {boolean}
   * @memberof Promotion
   */
  isExclusive?: boolean;
  /**
   *
   * @type {boolean}
   * @memberof Promotion
   */
  hasCoupons?: boolean;
  /**
   *
   * @type {string}
   * @memberof Promotion
   */
  description?: string | null;
  /**
   *
   * @type {number}
   * @memberof Promotion
   */
  maxUsageCount?: number;
  /**
   *
   * @type {number}
   * @memberof Promotion
   */
  maxUsageOnOrder?: number;
  /**
   *
   * @type {number}
   * @memberof Promotion
   */
  maxPersonalUsageCount?: number;
  /**
   *
   * @type {Date}
   * @memberof Promotion
   */
  startDate?: Date | null;
  /**
   *
   * @type {Date}
   * @memberof Promotion
   */
  endDate?: Date | null;
  /**
   *
   * @type {string}
   * @memberof Promotion
   */
  outerId?: string | null;
  /**
   *
   * @type {string}
   * @memberof Promotion
   */
  id?: string | null;
};
