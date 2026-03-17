import { AuditableEntity } from './AuditableEntity';
import { Role } from './Role';

export type SecurityUserLogin = {
  /**
   *
   * @type {string}
   * @memberof SecurityUserLogin
   */
  loginProvider?: string;
  /**
   *
   * @type {string}
   * @memberof SecurityUserLogin
   */
  providerKey?: string;
};

export type SecurityUser = AuditableEntity & {
  /**
   *
   * @type {string}
   * @memberof SecurityUser
   */
  storeId?: string;
  /**
   *
   * @type {string}
   * @memberof SecurityUser
   */
  memberId?: string;
  /**
   *
   * @type {boolean}
   * @memberof SecurityUser
   */
  isAdministrator?: boolean;
  /**
   *
   * @type {string}
   * @memberof SecurityUser
   */
  photoUrl?: string;
  /**
   *
   * @type {string}
   * @memberof SecurityUser
   */
  userType?: string;
  /**
   *
   * @type {string}
   * @memberof SecurityUser
   */
  status?: string;
  /**
   *
   * @type {string}
   * @memberof SecurityUser
   */
  password?: string;
  /**
   *
   * @type {Array<Role>}
   * @memberof SecurityUser
   */
  roles?: Array<Role>;
  /**
   *
   * @type {Date}
   * @memberof SecurityUser
   * @deprecated
   */
  lockoutEndDateUtc?: Date;
  /**
   *
   * @type {string}
   * @memberof SecurityUser
   * @deprecated
   */
  userState?: string;
  /**
   *
   * @type {Array<string>}
   * @memberof SecurityUser
   * @deprecated
   */
  permissions?: Array<string>;
  /**
   *
   * @type {Array<UserLogin>}
   * @memberof SecurityUser
   */
  logins?: Array<SecurityUserLogin>;
  /**
   *
   * @type {boolean}
   * @memberof SecurityUser
   */
  passwordExpired?: boolean;
  /**
   *
   * @type {Date}
   * @memberof SecurityUser
   */
  lastPasswordChangedDate?: Date;
  /**
   *
   * @type {Date}
   * @memberof SecurityUser
   */
  lastPasswordChangeRequestDate?: Date;
  /**
   *
   * @type {Date}
   * @memberof SecurityUser
   */
  lastLoginDate?: Date;
  /**
   *
   * @type {string}
   * @memberof SecurityUser
   */
  id?: string;
  /**
   *
   * @type {string}
   * @memberof SecurityUser
   */
  userName?: string;
  /**
   *
   * @type {string}
   * @memberof SecurityUser
   */
  normalizedUserName?: string;
  /**
   *
   * @type {string}
   * @memberof SecurityUser
   */
  email?: string;
  /**
   *
   * @type {string}
   * @memberof SecurityUser
   */
  normalizedEmail?: string;
  /**
   *
   * @type {boolean}
   * @memberof SecurityUser
   */
  emailConfirmed?: boolean;
  /**
   *
   * @type {string}
   * @memberof SecurityUser
   */
  passwordHash?: string;
  /**
   *
   * @type {string}
   * @memberof SecurityUser
   */
  securityStamp?: string;
  /**
   *
   * @type {string}
   * @memberof SecurityUser
   */
  concurrencyStamp?: string;
  /**
   *
   * @type {string}
   * @memberof SecurityUser
   */
  phoneNumber?: string;
  /**
   *
   * @type {boolean}
   * @memberof SecurityUser
   */
  phoneNumberConfirmed?: boolean;
  /**
   *
   * @type {boolean}
   * @memberof SecurityUser
   */
  twoFactorEnabled?: boolean;
  /**
   *
   * @type {Date}
   * @memberof SecurityUser
   */
  lockoutEnd?: Date;
  /**
   *
   * @type {boolean}
   * @memberof SecurityUser
   */
  lockoutEnabled?: boolean;
  /**
   *
   * @type {number}
   * @memberof SecurityUser
   */
  accessFailedCount?: number;
};
