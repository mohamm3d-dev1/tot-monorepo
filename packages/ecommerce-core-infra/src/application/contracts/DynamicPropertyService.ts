import { IRepositories } from '../../domain';
import { IBaseService } from '.';
import { Result } from './Result';
import { DTO, Models } from '../types';

export abstract class IDynamicPropertyServices extends IBaseService<IRepositories.IDynamicPropertyRepository> {
  abstract searchDictionaryItems(
    propertyId: string,
    objectType: Models.DynamicPropertyTypes,
    type: 'store' | 'catalog',
  ): Promise<
    Result<Array<DTO.IDictionaryItemDTO> | DTO.ISearchableDTO<Array<DTO.ICatalogDictionaryItemDTO>> | undefined>
  >;
  abstract createDictionaryItems(
    type: 'store' | 'catalog',
    data: Array<Partial<DTO.IDictionaryItemDTO>>,
    propertyId?: string,
    objectType?: Models.DynamicPropertyTypes,
  ): Promise<Result<boolean>>;

  abstract deleteDictionaryItem(
    dictionaryId: string,
    type: 'store' | 'catalog',
    objectType?: Models.DynamicPropertyTypes,
    propertyId?: string,
  ): Promise<Result<boolean>>;

  abstract searchCatalogDictionaryItems(
    filter: Models.SearchCatalogDictionaryItemsFilterInputs,
  ): Promise<Result<DTO.ISearchableDTO<Array<DTO.ICatalogDictionaryItemDTO>> | undefined>>;

  abstract searchDynamicProperties(
    filter: Models.SearchDynamicPropertiesFilterInputs,
  ): Promise<Result<DTO.ISearchableDTO<Array<DTO.IDynamicPropertyDTO>> | undefined>>;

  abstract updateDynamicProperties: (
    data: Partial<DTO.IDynamicPropertyDTO> | Partial<DTO.ICatalogDynamicPropertyDTO>,
    type: 'store' | 'catalog',
  ) => Promise<Result<boolean>>;

  abstract createDynamicProperties: (
    data: Partial<DTO.IDynamicPropertyDTO> | Partial<DTO.ICatalogDynamicPropertyDTO>,
    type: 'store' | 'catalog',
  ) => Promise<Result<DTO.IDynamicPropertyDTO>> | Promise<Result<DTO.ICatalogDynamicPropertyDTO>>;

  abstract deleteDynamicProperties: (
    objectType: Models.DynamicPropertyTypes,
    propertyId: string,
    type: 'store' | 'catalog',
  ) => Promise<Result<boolean>>;

  abstract getDynamicProperties: () => Promise<Result<Array<string>>>;
}
