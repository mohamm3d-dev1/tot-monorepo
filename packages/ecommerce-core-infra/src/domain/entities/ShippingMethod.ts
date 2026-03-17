import { Settings } from './Settings';

export type ShippingMethod = {
  /**
   *
   * @type {string}
   * @memberof ShippingMethod
   */
  code?: string;
  /**
   *
   * @type {string}
   * @memberof ShippingMethod
   */
  name?: string;
  /**
   *
   * @type {string}
   * @memberof ShippingMethod
   */
  description?: string;
  /**
   *
   * @type {string}
   * @memberof ShippingMethod
   */
  logoUrl?: string;
  /**
   *
   * @type {boolean}
   * @memberof ShippingMethod
   */
  isActive?: boolean;
  /**
   *
   * @type {number}
   * @memberof ShippingMethod
   */
  priority?: number;
  /**
   *
   * @type {string}
   * @memberof ShippingMethod
   */
  taxType?: string;
  /**
   *
   * @type {string}
   * @memberof ShippingMethod
   */
  storeId?: string;
  /**
   *
   * @type {Array<Settings>}
   * @memberof ShippingMethod
   */
  settings?: Array<Settings>;
  /**
   *
   * @type {string}
   * @memberof ShippingMethod
   */
  readonly typeName?: string;
  /**
   *
   * @type {string}
   * @memberof ShippingMethod
   */
  id?: string;
};
