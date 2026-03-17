import { ISettingsDTO } from './Settings';

export interface IShippingMethodDTO {
  /**
   *
   * @type {string}
   * @memberof IShippingMethodDTO
   */
  code?: string;
  /**
   *
   * @type {string}
   * @memberof IShippingMethodDTO
   */
  name?: string;
  /**
   *
   * @type {string}
   * @memberof IShippingMethodDTO
   */
  description?: string;
  /**
   *
   * @type {string}
   * @memberof IShippingMethodDTO
   */
  logoUrl?: string;
  /**
   *
   * @type {boolean}
   * @memberof IShippingMethodDTO
   */
  isActive?: boolean;
  /**
   *
   * @type {number}
   * @memberof IShippingMethodDTO
   */
  priority?: number;
  /**
   *
   * @type {string}
   * @memberof IShippingMethodDTO
   */
  taxType?: string;
  /**
   *
   * @type {string}
   * @memberof IShippingMethodDTO
   */
  storeId?: string;
  /**
   *
   * @type {Array<ISettingsDTO>}
   * @memberof IShippingMethodDTO
   */
  settings?: Array<ISettingsDTO>;
  /**
   *
   * @type {string}
   * @memberof IShippingMethodDTO
   */
  readonly typeName?: string;
  /**
   *
   * @type {string}
   * @memberof IShippingMethodDTO
   */
  id?: string;
}
