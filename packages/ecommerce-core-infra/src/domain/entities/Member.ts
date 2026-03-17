import { Address } from './Address';
import { AuditableEntity } from './AuditableEntity';
import { DynamicProperty } from './DynamicProperty';
import { Note } from './Note';
import { SEOInfo } from './SEOInfo';
import { SecurityUser } from './SecurityUser';

export type Member = AuditableEntity & {
  /**
   *
   * @type {string}
   * @memberof Member
   */
  name?: string;
  /**
   *
   * @type {string}
   * @memberof Member
   */
  memberType?: string;
  /**
   *
   * @type {string}
   * @memberof Member
   */
  outerId?: string;
  /**
   *
   * @type {string}
   * @memberof Member
   */
  status?: string;
  /**
   *
   * @type {Array<Address>}
   * @memberof Member
   */
  addresses?: Array<Address>;
  /**
   *
   * @type {Array<string>}
   * @memberof Member
   */
  phones?: Array<string>;
  /**
   *
   * @type {Array<string>}
   * @memberof Member
   */
  emails?: Array<string>;
  /**
   *
   * @type {Array<Note>}
   * @memberof Member
   */
  notes?: Array<Note>;
  /**
   *
   * @type {Array<string>}
   * @memberof Member
   */
  groups?: Array<string>;
  /**
   *
   * @type {string}
   * @memberof Member
   */
  iconUrl?: string;
  /**
   *
   * @type {string}
   * @memberof Member
   */
  description?: string;
  /**
   *
   * @type {string}
   * @memberof Member
   */
  siteUrl?: string;
  /**
   *
   * @type {string}
   * @memberof Member
   */
  groupName?: string;
  /**
   *
   * @type {string}
   * @memberof Member
   */
  logoUrl?: string;
  /**
   *
   * @type {string}
   * @memberof Member
   */
  readonly objectType?: string;
  /**
   *
   * @type {Array<User>}
   * @memberof Customer
   */
  securityAccounts?: Array<SecurityUser>;
  /**
   *
   * @type {Array<DynamicProperty>}
   * @memberof Member
   */
  dynamicProperties?: Array<DynamicProperty>;
  /**
   *
   * @type {string}
   * @memberof Member
   */
  readonly seoObjectType?: string;
  /**
   *
   * @type {Array<SEOInfo>}
   * @memberof Member
   */
  seoInfos?: Array<SEOInfo>;
  /**
   *
   * @type {string}
   * @memberof Member
   */
  id?: string;

  businessCategory?: string;
};
