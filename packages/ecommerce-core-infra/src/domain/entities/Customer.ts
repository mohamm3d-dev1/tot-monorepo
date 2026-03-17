import { Address } from './Address';
import { AuditableEntity } from './AuditableEntity';
import { DynamicProperty } from './DynamicProperty';
import { Note } from './Note';
import { SEOInfo } from './SEOInfo';
import { SecurityUser } from './SecurityUser';

export type Customer = AuditableEntity & {
  /**
   *
   * @type {string}
   * @memberof Customer
   */
  salutation?: string;
  /**
   *
   * @type {string}
   * @memberof Customer
   */
  fullName?: string;
  /**
   *
   * @type {string}
   * @memberof Customer
   */
  firstName?: string;
  /**
   *
   * @type {string}
   * @memberof Customer
   */
  middleName?: string;
  /**
   *
   * @type {string}
   * @memberof Customer
   */
  lastName?: string;
  /**
   *
   * @type {Date}
   * @memberof Customer
   */
  birthDate?: Date;
  /**
   *
   * @type {string}
   * @memberof Customer
   */
  defaultLanguage?: string;
  /**
   *
   * @type {string}
   * @memberof Customer
   */
  timeZone?: string;
  /**
   *
   * @type {Array<string>}
   * @memberof Customer
   */
  organizations?: Array<string>;
  /**
   *
   * @type {Array<string>}
   * @memberof Customer
   */
  associatedOrganizations?: Array<string>;
  /**
   *
   * @type {string}
   * @memberof Customer
   */
  taxPayerId?: string;
  /**
   *
   * @type {string}
   * @memberof Customer
   */
  preferredDelivery?: string;
  /**
   *
   * @type {string}
   * @memberof Customer
   */
  preferredCommunication?: string;
  /**
   *
   * @type {string}
   * @memberof Customer
   */
  defaultShippingAddressId?: string;
  /**
   *
   * @type {string}
   * @memberof Customer
   */
  defaultBillingAddressId?: string;
  /**
   *
   * @type {string}
   * @memberof Customer
   */
  photoUrl?: string;
  /**
   *
   * @type {boolean}
   * @memberof Customer
   */
  isAnonymized?: boolean;
  /**
   *
   * @type {string}
   * @memberof Customer
   */
  about?: string;
  /**
   *
   * @type {string}
   * @memberof Customer
   */
  objectType?: string;
  /**
   *
   * @type {Array<User>}
   * @memberof Customer
   */
  securityAccounts?: Array<SecurityUser>;
  /**
   *
   * @type {string}
   * @memberof Customer
   */
  name?: string;
  /**
   *
   * @type {string}
   * @memberof Customer
   */
  memberType?: string;
  /**
   *
   * @type {string}
   * @memberof Customer
   */
  outerId?: string;
  /**
   *
   * @type {string}
   * @memberof Customer
   */
  status?: string;
  /**
   *
   * @type {Array<Address>}
   * @memberof Customer
   */
  addresses?: Array<Address>;
  /**
   *
   * @type {Array<string>}
   * @memberof Customer
   */
  phones?: Array<string>;
  /**
   *
   * @type {Array<string>}
   * @memberof Customer
   */
  emails?: Array<string>;
  /**
   *
   * @type {Array<Note>}
   * @memberof Customer
   */
  notes?: Array<Note>;
  /**
   *
   * @type {Array<string>}
   * @memberof Customer
   */
  groups?: Array<string>;
  /**
   *
   * @type {string}
   * @memberof Customer
   */
  iconUrl?: string;
  /**
   *
   * @type {Array<DynamicProperty>}
   * @memberof Customer
   */
  dynamicProperties?: Array<DynamicProperty>;
  /**
   *
   * @type {string}
   * @memberof Customer
   */
  seoObjectType?: string;
  /**
   *
   * @type {Array<SEOInfo>}
   * @memberof Customer
   */
  seoInfos?: Array<SEOInfo>;
  /**
   *
   * @type {string}
   * @memberof Customer
   */
  id?: string;
};
