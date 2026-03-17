import { IPermissionDTO } from './Permission';

export interface IRoleDTO {
  /**
   *
   * @type {string}
   * @memberof IRoleDTO
   */
  description?: string;
  /**
   *
   * @type {Array<IPermissionDTO>}
   * @memberof IRoleDTO
   */
  permissions?: Array<IPermissionDTO>;
  /**
   *
   * @type {string}
   * @memberof IRoleDTO
   */
  id?: string;
  /**
   *
   * @type {string}
   * @memberof IRoleDTO
   */
  name?: string;
  /**
   *
   * @type {string}
   * @memberof IRoleDTO
   */
  normalizedName?: string;
  /**
   *
   * @type {string}
   * @memberof IRoleDTO
   */
  concurrencyStamp?: string;
}
