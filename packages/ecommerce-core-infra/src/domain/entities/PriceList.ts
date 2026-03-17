import { AuditableEntity } from './AuditableEntity';
import { Price } from './Price';
import { PriceAssignment } from './PriceAssignment';

export type PriceList = AuditableEntity & {
  /**
   *
   * @type {string}
   * @memberof PriceList
   */
  name?: string;
  /**
   *
   * @type {string}
   * @memberof PriceList
   */
  description?: string;
  /**
   *
   * @type {string}
   * @memberof PriceList
   */
  currency?: string;
  /**
   *
   * @type {string}
   * @memberof PriceList
   */
  outerId?: string;
  /**
   *
   * @type {number}
   * @memberof PriceList
   */
  priority?: number;
  /**
   *
   * @type {Array<Price>}
   * @memberof PriceList
   */
  prices?: Array<Price>;
  /**
   *
   * @type {Array<PriceAssignment>}
   * @memberof PriceList
   */
  assignments?: Array<PriceAssignment>;
  /**
   *
   * @type {string}
   * @memberof PriceList
   */
  id?: string;
};
