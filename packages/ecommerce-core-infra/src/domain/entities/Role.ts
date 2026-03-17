import { Permission } from './Permission';

export type Role = {
  /**
   *
   * @type {string}
   * @memberof Role
   */
  description?: string;
  /**
   *
   * @type {Array<Permission>}
   * @memberof Role
   */
  permissions?: Array<Permission>;
  /**
   *
   * @type {string}
   * @memberof Role
   */
  id?: string;
  /**
   *
   * @type {string}
   * @memberof Role
   */
  name?: string;
  /**
   *
   * @type {string}
   * @memberof Role
   */
  normalizedName?: string;
  /**
   *
   * @type {string}
   * @memberof Role
   */
  concurrencyStamp?: string;
};
