import { DynamicPropertyTypes, DynamicPropertyValueTypes } from '../models';
import { IAuditableDTO } from './AuditableDTO';

export interface IDynamicLocalizedValuesDTO {
  languageCode: string;
  value: any;
}

export interface IDynamicPropertyDisplayNameDTO {
  name?: string;
  locale?: string;
  languageCode?: string;
}

export interface ICatalogDictionaryItemDTO extends IAuditableDTO {
  id: string;
  propertyId: string;
  localizedValues?: Array<IDynamicLocalizedValuesDTO>;
  sortOrder: number;
  alias: string;
}

export interface IDictionaryItemDTO extends IAuditableDTO {
  id: string;
  propertyId: string;
  displayNames?: Array<IDynamicPropertyDisplayNameDTO>;
  name: string;
}

export interface IDynamicPropertyValidationRuleDTO extends IAuditableDTO {
  id?: string;
  isUnique?: boolean;
  charCountMin?: number;
  charCountMax?: number;
  regExp?: string;
  propertyId?: string;
}

export interface IDynamicPropertyValueDTO extends IAuditableDTO {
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
}

export interface IDynamicPropertyAttributeDTO extends IAuditableDTO {
  id: string;
  propertyId: string;
  displayNames?: Array<IDynamicPropertyDisplayNameDTO>;
  name: string;
  value: string;
}

export interface IDynamicPropertyBaseDTO {
  id: string;
  name: string;
  values: Array<IDynamicPropertyValueDTO>;
  attributes?: Array<IDynamicPropertyAttributeDTO>;
  displayNames?: Array<IDynamicPropertyDisplayNameDTO>;
  validationRules?: Array<IDynamicPropertyValidationRuleDTO>;
  validationRule?: IDynamicPropertyValidationRuleDTO;
  valueType: DynamicPropertyValueTypes;
}

export interface ICatalogDynamicPropertyDTO extends IAuditableDTO, IDynamicPropertyBaseDTO {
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
}

export interface IDynamicPropertyDTO extends IAuditableDTO, IDynamicPropertyBaseDTO {
  isArray?: boolean;
  isDictionary?: boolean;
  isMultilingual?: boolean;
  isRequired?: boolean;
  description?: string;
  objectType: DynamicPropertyTypes;
}
