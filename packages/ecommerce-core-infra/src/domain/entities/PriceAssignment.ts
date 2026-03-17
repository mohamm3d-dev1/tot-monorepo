import { AuditableEntity } from './AuditableEntity';
import { ConditionTree } from './ConditionTree';
import { PriceList } from './PriceList';

export type PriceAssignment = AuditableEntity & {
  /**
   *
   * @type {string}
   * @memberof PriceAssignment
   */
  catalogId?: string;
  /**
   *
   * @type {string}
   * @memberof PriceAssignment
   */
  storeId?: string;
  /**
   *
   * @type {string}
   * @memberof PriceAssignment
   */
  pricelistId?: string;
  /**
   *
   * @type {Pricelist}
   * @memberof PriceAssignment
   */
  pricelist?: PriceList;
  /**
   *
   * @type {string}
   * @memberof PriceAssignment
   */
  name?: string;
  /**
   *
   * @type {string}
   * @memberof PriceAssignment
   */
  description?: string;
  /**
   *
   * @type {number}
   * @memberof PriceAssignment
   */
  priority?: number;
  /**
   *
   * @type {Date}
   * @memberof PriceAssignment
   */
  startDate?: Date;
  /**
   *
   * @type {Date}
   * @memberof PriceAssignment
   */
  endDate?: Date;
  /**
   *
   * @type {ConditionTree}
   * @memberof PriceAssignment
   */
  dynamicExpression?: ConditionTree;
  /**
   *
   * @type {string}
   * @memberof PriceAssignment
   */
  outerId?: string;

  /**
   *
   * @type {string}
   * @memberof PriceAssignment
   */
  id?: string;
};
