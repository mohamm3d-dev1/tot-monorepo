import { ISeoInfoDTO } from "./SeoInfo";


/**
 *
 * @export
 */
export const StoreState = {
  Open: 'Open',
  Closed: 'Closed',
  RestrictedAccess: 'RestrictedAccess',
} as const;
export type StoreState = (typeof StoreState)[keyof typeof StoreState];

/**
 *
 * @export
 */
export const StoreSettingValueType = {
  ShortText: 'ShortText',
  LongText: 'LongText',
  Integer: 'Integer',
  Decimal: 'Decimal',
  DateTime: 'DateTime',
  Boolean: 'Boolean',
  SecureString: 'SecureString',
  Json: 'Json',
  PositiveInteger: 'PositiveInteger',
} as const;
export type StoreSettingValueType = (typeof StoreSettingValueType)[keyof typeof StoreSettingValueType];

/**
 *
 * @export
 */
export const RestDynamicPropertyValueType = {
  Undefined: 'Undefined',
  ShortText: 'ShortText',
  LongText: 'LongText',
  Integer: 'Integer',
  Decimal: 'Decimal',
  DateTime: 'DateTime',
  Boolean: 'Boolean',
  Html: 'Html',
  Image: 'Image',
} as const;
export type RestDynamicPropertyValueType =
  (typeof RestDynamicPropertyValueType)[keyof typeof RestDynamicPropertyValueType];

/**
 *
 * @export
 * @interface IRestDynamicPropertyNameDTO
 */
export interface IRestDynamicPropertyNameDTO {
  /**
   *
   * @type {string}
   * @memberof IRestDynamicPropertyNameDTO
   */
  locale?: string;
  /**
   *
   * @type {string}
   * @memberof IRestDynamicPropertyNameDTO
   */
  name?: string;
}

/**
 *
 * @export
 * @interface IStoreSettingEntryDTO
 */
export interface IStoreSettingEntryDTO {
  /**
   *
   * @type {boolean}
   * @memberof IStoreSettingEntryDTO
   */
  readonly itHasValues?: boolean;
  /**
   *
   * @type {string}
   * @memberof IStoreSettingEntryDTO
   */
  objectId?: string;
  /**
   *
   * @type {string}
   * @memberof IStoreSettingEntryDTO
   */
  objectType?: string;
  /**
   *
   * @type {boolean}
   * @memberof IStoreSettingEntryDTO
   */
  isReadOnly?: boolean;
  /**
   *
   * @type {object}
   * @memberof IStoreSettingEntryDTO
   */
  value?: object;
  /**
   *
   * @type {string}
   * @memberof IStoreSettingEntryDTO
   */
  id?: string;
  /**
   *
   * @type {boolean}
   * @memberof IStoreSettingEntryDTO
   */
  restartRequired?: boolean;
  /**
   *
   * @type {string}
   * @memberof IStoreSettingEntryDTO
   */
  moduleId?: string;
  /**
   *
   * @type {string}
   * @memberof IStoreSettingEntryDTO
   */
  groupName?: string;
  /**
   *
   * @type {string}
   * @memberof IStoreSettingEntryDTO
   */
  name?: string;
  /**
   *
   * @type {string}
   * @memberof IStoreSettingEntryDTO
   */
  displayName?: string;
  /**
   *
   * @type {boolean}
   * @memberof IStoreSettingEntryDTO
   */
  isRequired?: boolean;
  /**
   *
   * @type {boolean}
   * @memberof IStoreSettingEntryDTO
   */
  isHidden?: boolean;
  /**
   *
   * @type {StoreSettingValueType}
   * @memberof IStoreSettingEntryDTO
   */
  valueType?: StoreSettingValueType;
  /**
   *
   * @type {Array<object>}
   * @memberof IStoreSettingEntryDTO
   */
  allowedValues?: Array<object>;
  /**
   *
   * @type {object}
   * @memberof IStoreSettingEntryDTO
   */
  defaultValue?: object;
  /**
   *
   * @type {boolean}
   * @memberof IStoreSettingEntryDTO
   */
  isDictionary?: boolean;
}

/**
 *
 * @export
 * @interface IRestDynamicPropertyObjectValueDTO
 */
export interface IRestDynamicPropertyObjectValueDTO {
  /**
   *
   * @type {string}
   * @memberof IRestDynamicPropertyObjectValueDTO
   */
  objectType?: string;
  /**
   *
   * @type {string}
   * @memberof IRestDynamicPropertyObjectValueDTO
   */
  objectId?: string;
  /**
   *
   * @type {string}
   * @memberof IRestDynamicPropertyObjectValueDTO
   */
  locale?: string;
  /**
   *
   * @type {object}
   * @memberof IRestDynamicPropertyObjectValueDTO
   */
  value?: object;
  /**
   *
   * @type {string}
   * @memberof IRestDynamicPropertyObjectValueDTO
   */
  valueId?: string;
  /**
   *
   * @type {TotPlatformPlatformCoreDynamicPropertiesDynamicPropertyValueType}
   * @memberof IRestDynamicPropertyObjectValueDTO
   */
  valueType?: RestDynamicPropertyValueType;
  /**
   *
   * @type {string}
   * @memberof IRestDynamicPropertyObjectValueDTO
   */
  propertyId?: string;
  /**
   *
   * @type {string}
   * @memberof IRestDynamicPropertyObjectValueDTO
   */
  propertyName?: string;
}

/**
 *
 * @export
 * @interface IRestDynamicPropertiesDTO
 */
export interface IRestDynamicPropertiesDTO {
  /**
   *
   * @type {string}
   * @memberof IRestDynamicPropertiesDTO
   */
  objectId?: string;
  /**
   *
   * @type {Array<IRestDynamicPropertyObjectValueDTO>}
   * @memberof IRestDynamicPropertiesDTO
   */
  values?: Array<IRestDynamicPropertyObjectValueDTO>;
  /**
   *
   * @type {string}
   * @memberof IRestDynamicPropertiesDTO
   */
  name?: string;
  /**
   *
   * @type {string}
   * @memberof IRestDynamicPropertiesDTO
   */
  description?: string;
  /**
   *
   * @type {string}
   * @memberof IRestDynamicPropertiesDTO
   */
  objectType?: string;
  /**
   *
   * @type {boolean}
   * @memberof IRestDynamicPropertiesDTO
   */
  isArray?: boolean;
  /**
   *
   * @type {boolean}
   * @memberof IRestDynamicPropertiesDTO
   */
  isDictionary?: boolean;
  /**
   *
   * @type {boolean}
   * @memberof IRestDynamicPropertiesDTO
   */
  isMultilingual?: boolean;
  /**
   *
   * @type {boolean}
   * @memberof IRestDynamicPropertiesDTO
   */
  isRequired?: boolean;
  /**
   *
   * @type {number}
   * @memberof IRestDynamicPropertiesDTO
   */
  displayOrder?: number;
  /**
   *
   * @type {RestDynamicPropertyValueType}
   * @memberof IRestDynamicPropertiesDTO
   */
  valueType?: RestDynamicPropertyValueType;
  /**
   *
   * @type {Array<IRestDynamicPropertyNameDTO>}
   * @memberof IRestDynamicPropertiesDTO
   */
  displayNames?: Array<IRestDynamicPropertyNameDTO>;
  /**
   *
   * @type {Date}
   * @memberof IRestDynamicPropertiesDTO
   */
  createdDate?: Date;
  /**
   *
   * @type {Date}
   * @memberof IRestDynamicPropertiesDTO
   */
  modifiedDate?: Date;
  /**
   *
   * @type {string}
   * @memberof IRestDynamicPropertiesDTO
   */
  createdBy?: string;
  /**
   *
   * @type {string}
   * @memberof IRestDynamicPropertiesDTO
   */
  modifiedBy?: string;
  /**
   *
   * @type {string}
   * @memberof IRestDynamicPropertiesDTO
   */
  id?: string;
}

/**
 *
 * @export
 * @interface IStoreDTO
 */
export interface IStoreDTO {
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
   * @type {StoreState}
   * @memberof IStoreDTO
   */
  storeState?: StoreState;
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
  readonly seoObjectType?: string;
  /**
   *
   * @type {Array<ISeoInfoDTO>}
   * @memberof IStoreDTO
   */
  seoInfos?: Array<ISeoInfoDTO>;
  /**
   *
   * @type {string}
   * @memberof IStoreDTO
   */
  readonly objectType?: string;
  /**
   *
   * @type {Array<IRestDynamicPropertiesDTO>}
   * @memberof IStoreDTO
   */
  dynamicProperties?: Array<IRestDynamicPropertiesDTO>;
  /**
   *
   * @type {Array<IStoreSettingEntryDTO>}
   * @memberof IStoreDTO
   */
  settings?: Array<IStoreSettingEntryDTO>;
  /**
   *
   * @type {string}
   * @memberof IStoreDTO
   */
  readonly typeName?: string;
  /**
   *
   * @type {Array<string>}
   * @memberof IStoreDTO
   */
  scopes?: Array<string>;
  /**
   *
   * @type {Date}
   * @memberof IStoreDTO
   */
  createdDate?: Date;
  /**
   *
   * @type {Date}
   * @memberof IStoreDTO
   */
  modifiedDate?: Date;
  /**
   *
   * @type {string}
   * @memberof IStoreDTO
   */
  createdBy?: string;
  /**
   *
   * @type {string}
   * @memberof IStoreDTO
   */
  modifiedBy?: string;
  /**
   *
   * @type {string}
   * @memberof IStoreDTO
   */
  id?: string;
}
