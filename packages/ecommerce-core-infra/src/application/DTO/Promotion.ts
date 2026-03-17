import { IAuditableDTO } from './AuditableDTO';
import { IConditionTreeDTO } from './ConditionTree';

/**
 *
 * @export
 * @interface IPromotionDTO
 */
export interface IPromotionDTO extends IAuditableDTO {
  /**
   *
   * @type {boolean}
   * @memberof IPromotionDTO
   */
  isAllowCombiningWithSelf?: boolean;
  /**
   *
   * @type {IPromotionDTOConditionAndRewardTree}
   * @memberof IPromotionDTO
   */
  dynamicExpression?: IConditionTreeDTO;
  /**
   *
   * @type {string}
   * @memberof IPromotionDTO
   */
  store?: string | null;
  /**
   *
   * @type {Array<string>}
   * @memberof IPromotionDTO
   */
  storeIds?: Array<string> | null;
  /**
   *
   * @type {string}
   * @memberof IPromotionDTO
   */
  name?: string;
  /**
   *
   * @type {string}
   * @memberof IPromotionDTO
   */
  type?: string;
  /**
   *
   * @type {boolean}
   * @memberof IPromotionDTO
   */
  isActive?: boolean;
  /**
   *
   * @type {number}
   * @memberof IPromotionDTO
   */
  priority?: number;
  /**
   *
   * @type {boolean}
   * @memberof IPromotionDTO
   */
  isExclusive?: boolean;
  /**
   *
   * @type {boolean}
   * @memberof IPromotionDTO
   */
  hasCoupons?: boolean;
  /**
   *
   * @type {string}
   * @memberof IPromotionDTO
   */
  description?: string | null;
  /**
   *
   * @type {number}
   * @memberof IPromotionDTO
   */
  maxUsageCount?: number;
  /**
   *
   * @type {number}
   * @memberof IPromotionDTO
   */
  maxUsageOnOrder?: number;
  /**
   *
   * @type {number}
   * @memberof IPromotionDTO
   */
  maxPersonalUsageCount?: number;
  /**
   *
   * @type {Date}
   * @memberof IPromotionDTO
   */
  startDate?: Date | null;
  /**
   *
   * @type {Date}
   * @memberof IPromotionDTO
   */
  endDate?: Date | null;
  /**
   *
   * @type {string}
   * @memberof IPromotionDTO
   */
  outerId?: string | null;
  /**
   *
   * @type {string}
   * @memberof IPromotionDTO
   */
  id?: string | null;
}
