import { DynamicPropertyTypes, DynamicPropertyValueTypes } from '../models';
import { AuditableEntity } from './AuditableEntity';

export type DynamicLocalizedValues = {
  languageCode: string;
  value: any;
};

export type DynamicPropertyDisplayName = {
  name?: string;
  locale?: string;
  languageCode?: string;
};

export type CatalogDictionaryItem = AuditableEntity & {
  id: string;
  propertyId: string;
  localizedValues?: Array<DynamicLocalizedValues>;
  sortOrder: number;
  alias: string;
};

export type DictionaryItem = AuditableEntity & {
  id: string;
  propertyId: string;
  displayNames?: Array<DynamicPropertyDisplayName>;
  name: string;
};

export type DynamicPropertyValidationRule = AuditableEntity & {
  id?: string;
  isUnique?: boolean;
  charCountMin?: number;
  charCountMax?: number;
  regExp?: string;
  propertyId?: string;
};

export type DynamicPropertyValue = AuditableEntity & {
  propertyName?: string;
  propertyId?: string;
  languageCode?: string;
  alias?: string;
  valueType?: DynamicPropertyValueTypes;
  valueId?: string | null;
  value?: any;
  propertyMultivalue?: boolean;
  outerId?: string;
  isInherited?: boolean;
  ObjectType?: string;
  ObjectId?: string;
  locale?: string;
  id?: string;
};

export type DynamicPropertyAttribute = AuditableEntity & {
  id: string;
  propertyId: string;
  displayNames?: Array<DynamicPropertyDisplayName>;
  name: string;
  value: string;
};

type DynamicPropertyBase = {
  id: string;
  name: string;
  values: Array<DynamicPropertyValue>;
  attributes?: Array<DynamicPropertyAttribute>;
  displayNames?: Array<DynamicPropertyDisplayName>;
  validationRules?: Array<DynamicPropertyValidationRule>;
  validationRule?: DynamicPropertyValidationRule;
  valueType: DynamicPropertyValueTypes;
};

export type CatalogDynamicProperty = AuditableEntity &
  DynamicPropertyBase & {
    isReadOnly: boolean;
    isManageable: boolean;
    isNew: boolean;
    catalogId?: string;
    categoryId?: string;
    required: boolean;
    dictionary: boolean;
    multivalue: boolean;
    multilanguage: boolean;
    hidden: boolean;
    type: string;
    outerId?: string;
    ownerName?: string;
    displayOrder?: number;
    isInherited: boolean;
  };

export type DynamicProperty = AuditableEntity &
  DynamicPropertyBase & {
    isArray?: boolean;
    isDictionary?: boolean;
    isMultilingual?: boolean;
    isRequired?: boolean;
    description?: string;
    objectType: DynamicPropertyTypes;
  };
