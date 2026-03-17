import { AuditableEntity } from './AuditableEntity';
import { DynamicProperty } from './DynamicProperty';
import { SEOInfo } from './SEOInfo';
import { Settings } from './Settings';

export type Store = AuditableEntity & {
  /**
   *
   * @type {string}
   * @memberof Store
   */
  name?: string;
  /**
   *
   * @type {string}
   * @memberof Store
   */
  description?: string;
  /**
   *
   * @type {string}
   * @memberof Store
   */
  storeState?: string;
  /**
   *
   * @type {string}
   * @memberof Store
   */
  timeZone?: string;
  /**
   *
   * @type {string}
   * @memberof Store
   */
  country?: string;
  /**
   *
   * @type {string}
   * @memberof Store
   */
  region?: string;
  /**
   *
   * @type {string}
   * @memberof Store
   */
  defaultLanguage?: string;
  /**
   *
   * @type {string}
   * @memberof Store
   */
  defaultCurrency?: string;
  /**
   *
   * @type {string}
   * @memberof Store
   */
  catalog?: string;
  /**
   *
   * @type {boolean}
   * @memberof Store
   */
  creditCardSavePolicy?: boolean;
  /**
   *
   * @type {string}
   * @memberof Store
   */
  url?: string;
  /**
   *
   * @type {string}
   * @memberof Store
   */
  secureUrl?: string;
  /**
   *
   * @type {string}
   * @memberof Store
   */
  email?: string;
  /**
   *
   * @type {string}
   * @memberof Store
   */
  adminEmail?: string;
  /**
   *
   * @type {string}
   * @memberof Store
   */
  emailName?: string;
  /**
   *
   * @type {string}
   * @memberof Store
   */
  adminEmailName?: string;
  /**
   *
   * @type {boolean}
   * @memberof Store
   */
  displayOutOfStock?: boolean;
  /**
   *
   * @type {string}
   * @memberof Store
   */
  outerId?: string;
  /**
   *
   * @type {string}
   * @memberof Store
   */
  mainFulfillmentCenterId?: string;
  /**
   *
   * @type {Array<string>}
   * @memberof Store
   */
  additionalFulfillmentCenterIds?: Array<string>;
  /**
   *
   * @type {string}
   * @memberof Store
   */
  mainReturnsFulfillmentCenterId?: string;
  /**
   *
   * @type {Array<string>}
   * @memberof Store
   */
  returnsFulfillmentCenterIds?: Array<string>;
  /**
   *
   * @type {Array<string>}
   * @memberof Store
   */
  languages?: Array<string>;
  /**
   *
   * @type {Array<string>}
   * @memberof Store
   */
  currencies?: Array<string>;
  /**
   *
   * @type {Array<string>}
   * @memberof Store
   */
  trustedGroups?: Array<string>;
  /**
   *
   * @type {string}
   * @memberof Store
   */
  seoObjectType?: string;
  /**
   *
   * @type {Array<SEOInfo>}
   * @memberof Store
   */
  seoInfos?: Array<SEOInfo>;
  /**
   *
   * @type {string}
   * @memberof Store
   */
  objectType?: string;
  /**
   *
   * @type {Array<DynamicProperty>}
   * @memberof Store
   */
  dynamicProperties?: Array<DynamicProperty>;
  /**
   *
   * @type {Array<Settings>}
   * @memberof Store
   */
  settings?: Array<Settings>;
  /**
   *
   * @type {string}
   * @memberof Store
   */
  typeName?: string;
  /**
   *
   * @type {Array<string>}
   * @memberof Store
   */
  scopes?: Array<string>;
  /**
   *
   * @type {string}
   * @memberof Store
   */
  id?: string;
};
