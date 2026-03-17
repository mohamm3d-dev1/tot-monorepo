import { Models } from '../../application/types';
import {
  CatalogDictionaryItem,
  CatalogDynamicProperty,
  DictionaryItem,
  DynamicProperty,
  SearchableEntity,
} from '../entities';
import { Result, SearchCatalogDictionaryItemsFilterInputs, SearchDynamicPropertiesFilterInputs } from '../models';

import { IEntityBaseRepository } from './EntityBaseRepository';

export interface IDynamicPropertyRepository extends IEntityBaseRepository {
  searchDictionaryItems: (
    propertyId: string,
    objectType: Models.DynamicPropertyTypes,
  ) => Promise<Result<Array<DictionaryItem> | undefined>>;

  createStoreDictionaryItems: (
    propertyId: string,
    objectType: Models.DynamicPropertyTypes,
    data: Array<Partial<DictionaryItem>>,
  ) => Promise<Result<boolean>>;

  deleteStoreDictionaryItem: (
    propertyId: string,
    objectType: Models.DynamicPropertyTypes,
    dictionaryId: string,
  ) => Promise<Result<boolean>>;

  deleteCatalogDictionaryItem: (dictionaryId: string) => Promise<Result<boolean>>;
  createCatalogDictionaryItems: (data: Array<Partial<CatalogDictionaryItem>>) => Promise<Result<boolean>>;

  searchCatalogDictionaryItems: (
    filter: SearchCatalogDictionaryItemsFilterInputs,
  ) => Promise<Result<SearchableEntity<Array<CatalogDictionaryItem>> | undefined>>;

  searchStoreDynamicProperties: (
    filter: SearchDynamicPropertiesFilterInputs,
  ) => Promise<Result<SearchableEntity<Array<DynamicProperty>> | undefined>>;

  updateStoreDynamicProperties: (data: Partial<DynamicProperty>) => Promise<Result<boolean>>;

  updateCatalogDynamicProperty: (data: Partial<CatalogDynamicProperty>) => Promise<Result<boolean>>;

  createDynamicProperties: (data: Partial<DynamicProperty>) => Promise<Result<DynamicProperty>>;

  deleteStoreDynamicProperties: (
    objectType: Models.DynamicPropertyTypes,
    propertyId: string,
  ) => Promise<Result<boolean>>;

  deleteCatalogDynamicProperty: (propertyId: string) => Promise<Result<boolean>>;

  getDynamicProperties: () => Promise<Result<Array<string>>>;

  getNewCatalogDynamicProperty: (catalogId: string) => Promise<Result<CatalogDynamicProperty>>;
}
