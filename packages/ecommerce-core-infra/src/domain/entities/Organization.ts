import { Address } from './Address';
import { AuditableEntity } from './AuditableEntity';
import { DynamicProperty } from './DynamicProperty';
import { Note } from './Note';
import { SEOInfo } from './SEOInfo';

export type Organization = AuditableEntity & {
  /**
   *
   * @type {string}
   * @memberof Organization
   */
  description?: string;
  /**
   *
   * @type {string}
   * @memberof Organization
   */
  businessCategory?: string;
  /**
   *
   * @type {string}
   * @memberof Organization
   */
  ownerId?: string;
  /**
   *
   * @type {string}
   * @memberof Organization
   */
  parentId?: string;
  /**
   *
   * @type {string}
   * @memberof Organization
   */
  objectType?: string;
  /**
   *
   * @type {string}
   * @memberof Organization
   */
  name?: string;
  /**
   *
   * @type {string}
   * @memberof Organization
   */
  memberType?: string;
  /**
   *
   * @type {string}
   * @memberof Organization
   */
  outerId?: string;
  /**
   *
   * @type {string}
   * @memberof Organization
   */
  status?: string;
  /**
   *
   * @type {Array<Address>}
   * @memberof Organization
   */
  addresses?: Array<Address>;
  /**
   *
   * @type {Array<string>}
   * @memberof Organization
   */
  phones?: Array<string>;
  /**
   *
   * @type {Array<string>}
   * @memberof Organization
   */
  emails?: Array<string>;
  /**
   *
   * @type {Array<Note>}
   * @memberof Organization
   */
  notes?: Array<Note>;
  /**
   *
   * @type {Array<string>}
   * @memberof Organization
   */
  groups?: Array<string>;
  /**
   *
   * @type {string}
   * @memberof Organization
   */
  iconUrl?: string;
  /**
   *
   * @type {Array<DynamicProperty>}
   * @memberof Organization
   */
  dynamicProperties?: Array<DynamicProperty>;
  /**
   *
   * @type {string}
   * @memberof Organization
   */
  seoObjectType?: string;
  /**
   *
   * @type {Array<SEOInfo>}
   * @memberof Organization
   */
  seoInfos?: Array<SEOInfo>;

  /**
   *
   * @type {string}
   * @memberof Organization
   */
  id?: string;
};
