import { AuditableEntity } from './AuditableEntity';
import { PriceList } from './PriceList';

export type Price = AuditableEntity & {
  /**
   *
   * @type {string}
   * @memberof Price
   */
  pricelistId?: string;
  /**
   *
   * @type {Pricelist}
   * @memberof Price
   */
  pricelist?: PriceList;
  /**
   *
   * @type {string}
   * @memberof Price
   */
  currency?: string;
  /**
   *
   * @type {string}
   * @memberof Price
   */
  productId?: string;
  /**
   *
   * @type {number}
   * @memberof Price
   */
  sale?: number;
  /**
   *
   * @type {number}
   * @memberof Price
   */
  list?: number;
  /**
   *
   * @type {number}
   * @memberof Price
   */
  minQuantity?: number;
  /**
   *
   * @type {Date}
   * @memberof Price
   */
  startDate?: Date;
  /**
   *
   * @type {Date}
   * @memberof Price
   */
  endDate?: Date;
  /**
   *
   * @type {number}
   * @memberof Price
   */
  effectiveValue?: number;
  /**
   *
   * @type {string}
   * @memberof Price
   */
  outerId?: string;

  /**
   *
   * @type {string}
   * @memberof Price
   */
  id?: string;
};
