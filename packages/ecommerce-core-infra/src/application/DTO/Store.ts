import { IAuditableDTO } from './AuditableDTO';
import { IDynamicPropertyDTO } from './DynamicProperty';
import { ISEOInfoDTO } from './SEOInfo';
import { ISettingsDTO } from './Settings';

export interface IStoreDTO extends IAuditableDTO {
  /**
   *
   * @type {string}
   * @memberof IStoreDTO
   */
  name?: string;
  /**
   *
   * @type {string}
   * @memberof IStoreDTO
   */
  description?: string;
  /**
   *
   * @type {string}
   * @memberof IStoreDTO
   */
  storeState?: string;
  /**
   *
   * @type {string}
   * @memberof IStoreDTO
   */
  timeZone?: string;
  /**
   *
   * @type {string}
   * @memberof IStoreDTO
   */
  country?: string;
  /**
   *
   * @type {string}
   * @memberof IStoreDTO
   */
  region?: string;
  /**
   *
   * @type {string}
   * @memberof IStoreDTO
   */
  defaultLanguage?: string;
  /**
   *
   * @type {string}
   * @memberof IStoreDTO
   */
  defaultCurrency?: string;
  /**
   *
   * @type {string}
   * @memberof IStoreDTO
   */
  catalog?: string;
  /**
   *
   * @type {boolean}
   * @memberof IStoreDTO
   */
  creditCardSavePolicy?: boolean;
  /**
   *
   * @type {string}
   * @memberof IStoreDTO
   */
  url?: string;
  /**
   *
   * @type {string}
   * @memberof IStoreDTO
   */
  secureUrl?: string;
  /**
   *
   * @type {string}
   * @memberof IStoreDTO
   */
  email?: string;
  /**
   *
   * @type {string}
   * @memberof IStoreDTO
   */
  adminEmail?: string;
  /**
   *
   * @type {string}
   * @memberof IStoreDTO
   */
  emailName?: string;
  /**
   *
   * @type {string}
   * @memberof IStoreDTO
   */
  adminEmailName?: string;
  /**
   *
   * @type {boolean}
   * @memberof IStoreDTO
   */
  displayOutOfStock?: boolean;
  /**
   *
   * @type {string}
   * @memberof IStoreDTO
   */
  outerId?: string;
  /**
   *
   * @type {string}
   * @memberof IStoreDTO
   */
  mainFulfillmentCenterId?: string;
  /**
   *
   * @type {Array<string>}
   * @memberof IStoreDTO
   */
  additionalFulfillmentCenterIds?: Array<string>;
  /**
   *
   * @type {string}
   * @memberof IStoreDTO
   */
  mainReturnsFulfillmentCenterId?: string;
  /**
   *
   * @type {Array<string>}
   * @memberof IStoreDTO
   */
  returnsFulfillmentCenterIds?: Array<string>;
  /**
   *
   * @type {Array<string>}
   * @memberof IStoreDTO
   */
  languages?: Array<string>;
  /**
   *
   * @type {Array<string>}
   * @memberof IStoreDTO
   */
  currencies?: Array<string>;
  /**
   *
   * @type {Array<string>}
   * @memberof IStoreDTO
   */
  trustedGroups?: Array<string>;
  /**
   *
   * @type {string}
   * @memberof IStoreDTO
   */
  seoObjectType?: string;
  /**
   *
   * @type {Array<ISEOInfoDTO>}
   * @memberof IStoreDTO
   */
  seoInfos?: Array<ISEOInfoDTO>;
  /**
   *
   * @type {string}
   * @memberof IStoreDTO
   */
  objectType?: string;
  /**
   *
   * @type {Array<IDynamicPropertyDTO>}
   * @memberof IStoreDTO
   */
  dynamicProperties?: Array<IDynamicPropertyDTO>;
  /**
   *
   * @type {Array<ISettingsDTO>}
   * @memberof IStoreDTO
   */
  settings?: Array<ISettingsDTO>;
  /**
   *
   * @type {string}
   * @memberof IStoreDTO
   */
  typeName?: string;
  /**
   *
   * @type {Array<string>}
   * @memberof IStoreDTO
   */
  scopes?: Array<string>;
  /**
   *
   * @type {string}
   * @memberof IStoreDTO
   */
  id?: string;
}
