import { Address } from './Address';
import { AuditableEntity } from './AuditableEntity';
import { DynamicProperty } from './DynamicProperty';
import { Note } from './Note';
import { SEOInfo } from './SEOInfo';
import { SecurityUser } from './SecurityUser';

export type Employee = AuditableEntity & {
  /**
   *
   * @type {string}
   * @memberof Employee
   */
  salutation?: string;
  /**
   *
   * @type {string}
   * @memberof Employee
   */
  fullName?: string;
  /**
   *
   * @type {string}
   * @memberof Employee
   */
  firstName?: string;
  /**
   *
   * @type {string}
   * @memberof Employee
   */
  middleName?: string;
  /**
   *
   * @type {string}
   * @memberof Employee
   */
  lastName?: string;
  /**
   *
   * @type {Date}
   * @memberof Employee
   */
  birthDate?: Date;
  /**
   *
   * @type {string}
   * @memberof Employee
   */
  defaultLanguage?: string;
  /**
   *
   * @type {string}
   * @memberof Employee
   */
  timeZone?: string;
  /**
   *
   * @type {Array<string>}
   * @memberof Employee
   */
  organizations?: Array<string>;
  /**
   *
   * @type {string}
   * @memberof Employee
   */
  employeeType?: string;
  /**
   *
   * @type {boolean}
   * @memberof Employee
   */
  isActive?: boolean;
  /**
   *
   * @type {string}
   * @memberof Employee
   */
  photoUrl?: string;
  /**
   *
   * @type {string}
   * @memberof Employee
   */
  objectType?: string;
  /**
   *
   * @type {Array<SecurityUser>}
   * @memberof Employee
   */
  securityAccounts?: Array<SecurityUser>;
  /**
   *
   * @type {string}
   * @memberof Employee
   */
  name?: string;
  /**
   *
   * @type {string}
   * @memberof Employee
   */
  memberType?: string;
  /**
   *
   * @type {string}
   * @memberof Employee
   */
  outerId?: string;
  /**
   *
   * @type {string}
   * @memberof Employee
   */
  status?: string;
  /**
   *
   * @type {Array<Address>}
   * @memberof Employee
   */
  addresses?: Array<Address>;
  /**
   *
   * @type {Array<string>}
   * @memberof Employee
   */
  phones?: Array<string>;
  /**
   *
   * @type {Array<string>}
   * @memberof Employee
   */
  emails?: Array<string>;
  /**
   *
   * @type {Array<Note>}
   * @memberof Employee
   */
  notes?: Array<Note>;
  /**
   *
   * @type {Array<string>}
   * @memberof Employee
   */
  groups?: Array<string>;
  /**
   *
   * @type {string}
   * @memberof Employee
   */
  iconUrl?: string;
  /**
   *
   * @type {Array<DynamicProperty>}
   * @memberof Employee
   */
  dynamicProperties?: Array<DynamicProperty>;
  /**
   *
   * @type {string}
   * @memberof Employee
   */
  seoObjectType?: string;
  /**
   *
   * @type {Array<SEOInfo>}
   * @memberof Employee
   */
  seoInfos?: Array<SEOInfo>;
  /**
   *
   * @type {string}
   * @memberof Employee
   */
  id?: string;
};
