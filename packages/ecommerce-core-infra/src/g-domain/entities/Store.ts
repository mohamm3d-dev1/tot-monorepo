import { EntityInfo } from './EntityInfo';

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
 * @type RestDynamicPropertyName
 */
export type RestDynamicPropertyName = {
  /**
   *
   * @type {string}
   * @memberof RestDynamicPropertyName
   */
  locale?: string;
  /**
   *
   * @type {string}
   * @memberof RestDynamicPropertyName
   */
  name?: string;
};

/**
 *
 * @export
 * @type StoreSettingEntry
 */
export type StoreSettingEntry = {
  /**
   *
   * @type {boolean}
   * @memberof StoreSettingEntry
   */
  readonly itHasValues?: boolean;
  /**
   *
   * @type {string}
   * @memberof StoreSettingEntry
   */
  objectId?: string;
  /**
   *
   * @type {string}
   * @memberof StoreSettingEntry
   */
  objectType?: string;
  /**
   *
   * @type {boolean}
   * @memberof StoreSettingEntry
   */
  isReadOnly?: boolean;
  /**
   *
   * @type {object}
   * @memberof StoreSettingEntry
   */
  value?: object;
  /**
   *
   * @type {string}
   * @memberof StoreSettingEntry
   */
  id?: string;
  /**
   *
   * @type {boolean}
   * @memberof StoreSettingEntry
   */
  restartRequired?: boolean;
  /**
   *
   * @type {string}
   * @memberof StoreSettingEntry
   */
  moduleId?: string;
  /**
   *
   * @type {string}
   * @memberof StoreSettingEntry
   */
  groupName?: string;
  /**
   *
   * @type {string}
   * @memberof StoreSettingEntry
   */
  name?: string;
  /**
   *
   * @type {string}
   * @memberof StoreSettingEntry
   */
  displayName?: string;
  /**
   *
   * @type {boolean}
   * @memberof StoreSettingEntry
   */
  isRequired?: boolean;
  /**
   *
   * @type {boolean}
   * @memberof StoreSettingEntry
   */
  isHidden?: boolean;
  /**
   *
   * @type {StoreSettingValueType}
   * @memberof StoreSettingEntry
   */
  valueType?: StoreSettingValueType;
  /**
   *
   * @type {Array<object>}
   * @memberof StoreSettingEntry
   */
  allowedValues?: Array<object>;
  /**
   *
   * @type {object}
   * @memberof StoreSettingEntry
   */
  defaultValue?: object;
  /**
   *
   * @type {boolean}
   * @memberof StoreSettingEntry
   */
  isDictionary?: boolean;
};

/**
 *
 * @export
 * @type RestDynamicPropertyObjectValue
 */
export type RestDynamicPropertyObjectValue = {
  /**
   *
   * @type {string}
   * @memberof RestDynamicPropertyObjectValue
   */
  objectType?: string;
  /**
   *
   * @type {string}
   * @memberof RestDynamicPropertyObjectValue
   */
  objectId?: string;
  /**
   *
   * @type {string}
   * @memberof RestDynamicPropertyObjectValue
   */
  locale?: string;
  /**
   *
   * @type {object}
   * @memberof RestDynamicPropertyObjectValue
   */
  value?: object;
  /**
   *
   * @type {string}
   * @memberof RestDynamicPropertyObjectValue
   */
  valueId?: string;
  /**
   *
   * @type {TotPlatformPlatformCoreDynamicPropertiesDynamicPropertyValueType}
   * @memberof RestDynamicPropertyObjectValue
   */
  valueType?: RestDynamicPropertyValueType;
  /**
   *
   * @type {string}
   * @memberof RestDynamicPropertyObjectValue
   */
  propertyId?: string;
  /**
   *
   * @type {string}
   * @memberof RestDynamicPropertyObjectValue
   */
  propertyName?: string;
};

/**
 *
 * @export
 * @type RestDynamicProperties
 */
export type RestDynamicProperties = {
  /**
   *
   * @type {string}
   * @memberof RestDynamicProperties
   */
  objectId?: string;
  /**
   *
   * @type {Array<RestDynamicPropertyObjectValue>}
   * @memberof RestDynamicProperties
   */
  values?: Array<RestDynamicPropertyObjectValue>;
  /**
   *
   * @type {string}
   * @memberof RestDynamicProperties
   */
  name?: string;
  /**
   *
   * @type {string}
   * @memberof RestDynamicProperties
   */
  description?: string;
  /**
   *
   * @type {string}
   * @memberof RestDynamicProperties
   */
  objectType?: string;
  /**
   *
   * @type {boolean}
   * @memberof RestDynamicProperties
   */
  isArray?: boolean;
  /**
   *
   * @type {boolean}
   * @memberof RestDynamicProperties
   */
  isDictionary?: boolean;
  /**
   *
   * @type {boolean}
   * @memberof RestDynamicProperties
   */
  isMultilingual?: boolean;
  /**
   *
   * @type {boolean}
   * @memberof RestDynamicProperties
   */
  isRequired?: boolean;
  /**
   *
   * @type {number}
   * @memberof RestDynamicProperties
   */
  displayOrder?: number;
  /**
   *
   * @type {RestDynamicPropertyValueType}
   * @memberof RestDynamicProperties
   */
  valueType?: RestDynamicPropertyValueType;
  /**
   *
   * @type {Array<RestDynamicPropertyName>}
   * @memberof RestDynamicProperties
   */
  displayNames?: Array<RestDynamicPropertyName>;
  /**
   *
   * @type {Date}
   * @memberof RestDynamicProperties
   */
  createdDate?: Date;
  /**
   *
   * @type {Date}
   * @memberof RestDynamicProperties
   */
  modifiedDate?: Date;
  /**
   *
   * @type {string}
   * @memberof RestDynamicProperties
   */
  createdBy?: string;
  /**
   *
   * @type {string}
   * @memberof RestDynamicProperties
   */
  modifiedBy?: string;
  /**
   *
   * @type {string}
   * @memberof RestDynamicProperties
   */
  id?: string;
};

/**
 *
 * @export
 * @type Store
 */
export type Store = {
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
   * @type {StoreState}
   * @memberof Store
   */
  storeState?: StoreState;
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
  readonly seoObjectType?: string;
  /**
   *
   * @type {Array<EntityInfo>}
   * @memberof Store
   */
  seoInfos?: Array<EntityInfo>;
  /**
   *
   * @type {string}
   * @memberof Store
   */
  readonly objectType?: string;
  /**
   *
   * @type {Array<RestDynamicProperties>}
   * @memberof Store
   */
  dynamicProperties?: Array<RestDynamicProperties>;
  /**
   *
   * @type {Array<StoreSettingEntry>}
   * @memberof Store
   */
  settings?: Array<StoreSettingEntry>;
  /**
   *
   * @type {string}
   * @memberof Store
   */
  readonly typeName?: string;
  /**
   *
   * @type {Array<string>}
   * @memberof Store
   */
  scopes?: Array<string>;
  /**
   *
   * @type {Date}
   * @memberof Store
   */
  createdDate?: Date;
  /**
   *
   * @type {Date}
   * @memberof Store
   */
  modifiedDate?: Date;
  /**
   *
   * @type {string}
   * @memberof Store
   */
  createdBy?: string;
  /**
   *
   * @type {string}
   * @memberof Store
   */
  modifiedBy?: string;
  /**
   *
   * @type {string}
   * @memberof Store
   */
  id?: string;
};
