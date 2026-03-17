import { IAuditableDTO } from './AuditableDTO';
import { IRoleDTO } from './Role';

export interface ISecurityUserLoginDTO {
  /**
   *
   * @type {string}
   * @memberof ISecurityUserLoginDTO
   */
  loginProvider?: string;
  /**
   *
   * @type {string}
   * @memberof ISecurityUserLoginDTO
   */
  providerKey?: string;
}

export interface ISecurityUserDTO extends IAuditableDTO {
  /**
   *
   * @type {string}
   * @memberof ISecurityUserDTO
   */
  storeId?: string;
  /**
   *
   * @type {string}
   * @memberof ISecurityUserDTO
   */
  memberId?: string;
  /**
   *
   * @type {boolean}
   * @memberof ISecurityUserDTO
   */
  isAdministrator?: boolean;
  /**
   *
   * @type {string}
   * @memberof ISecurityUserDTO
   */
  photoUrl?: string;
  /**
   *
   * @type {string}
   * @memberof ISecurityUserDTO
   */
  userType?: string;
  /**
   *
   * @type {string}
   * @memberof ISecurityUserDTO
   */
  status?: string;
  /**
   *
   * @type {string}
   * @memberof ISecurityUserDTO
   */
  password?: string;
  /**
   *
   * @type {Array<IRoleDTO>}
   * @memberof ISecurityUserDTO
   */
  roles?: Array<IRoleDTO>;
  /**
   *
   * @type {Date}
   * @memberof ISecurityUserDTO
   * @deprecated
   */
  lockoutEndDateUtc?: Date;
  /**
   *
   * @type {string}
   * @memberof ISecurityUserDTO
   * @deprecated
   */
  userState?: string;
  /**
   *
   * @type {Array<string>}
   * @memberof ISecurityUserDTO
   * @deprecated
   */
  permissions?: Array<string>;
  /**
   *
   * @type {Array<IUserLoginDTO>}
   * @memberof ISecurityUserDTO
   */
  logins?: Array<ISecurityUserLoginDTO>;
  /**
   *
   * @type {boolean}
   * @memberof ISecurityUserDTO
   */
  passwordExpired?: boolean;
  /**
   *
   * @type {Date}
   * @memberof ISecurityUserDTO
   */
  lastPasswordChangedDate?: Date;
  /**
   *
   * @type {Date}
   * @memberof ISecurityUserDTO
   */
  lastPasswordChangeRequestDate?: Date;
  /**
   *
   * @type {Date}
   * @memberof ISecurityUserDTO
   */
  lastLoginDate?: Date;
  /**
   *
   * @type {string}
   * @memberof ISecurityUserDTO
   */
  id?: string;
  /**
   *
   * @type {string}
   * @memberof ISecurityUserDTO
   */
  userName?: string;
  /**
   *
   * @type {string}
   * @memberof ISecurityUserDTO
   */
  normalizedUserName?: string;
  /**
   *
   * @type {string}
   * @memberof ISecurityUserDTO
   */
  email?: string;
  /**
   *
   * @type {string}
   * @memberof ISecurityUserDTO
   */
  normalizedEmail?: string;
  /**
   *
   * @type {boolean}
   * @memberof ISecurityUserDTO
   */
  emailConfirmed?: boolean;
  /**
   *
   * @type {string}
   * @memberof ISecurityUserDTO
   */
  passwordHash?: string;
  /**
   *
   * @type {string}
   * @memberof ISecurityUserDTO
   */
  securityStamp?: string;
  /**
   *
   * @type {string}
   * @memberof ISecurityUserDTO
   */
  concurrencyStamp?: string;
  /**
   *
   * @type {string}
   * @memberof ISecurityUserDTO
   */
  phoneNumber?: string;
  /**
   *
   * @type {boolean}
   * @memberof ISecurityUserDTO
   */
  phoneNumberConfirmed?: boolean;
  /**
   *
   * @type {boolean}
   * @memberof ISecurityUserDTO
   */
  twoFactorEnabled?: boolean;
  /**
   *
   * @type {Date}
   * @memberof ISecurityUserDTO
   */
  lockoutEnd?: Date;
  /**
   *
   * @type {boolean}
   * @memberof ISecurityUserDTO
   */
  lockoutEnabled?: boolean;
  /**
   *
   * @type {number}
   * @memberof ISecurityUserDTO
   */
  accessFailedCount?: number;
}
