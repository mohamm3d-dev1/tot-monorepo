import { Models as DomainModels, Models } from '../../domain';

import { IDynamicPropertyServices } from '../contracts';
import { Utils } from '../common';
import { Contracts, DTO } from '../types';
import { SearchCatalogDictionaryItemsFilterInputs, SearchDynamicPropertiesFilterInputs } from '../models';

export class DynamicPropertyServices extends IDynamicPropertyServices {
  protected setContext() {
    this._context = new this._repos.DynamicPropertyRepository(
      this._client,
      this._configurations.selectedStoreId,
      this._configurations.selectedCatalogId,
      Utils.convertEnumToStr(this._configurations.defaultCultureName),
      Utils.convertEnumToStr(this._configurations.defaultCurrency),
      this._configurations.user?.id,
    );
  }

  searchDictionaryItems(
    propertyId: string,
    objectType: Models.DynamicPropertyTypes,
    type: 'store' | 'catalog',
  ): Promise<
    Contracts.Result<
      Array<DTO.IDictionaryItemDTO> | DTO.ISearchableDTO<Array<DTO.ICatalogDictionaryItemDTO>> | undefined
    >
  > {
    if (type === 'store') return this.searchStoreDictionaryItems(propertyId, objectType);
    else {
      return this.searchCatalogDictionaryItems({ propertyIds: [propertyId] });
    }
  }

  createStoreDictionaryItems(
    propertyId: string,
    objectType: Models.DynamicPropertyTypes,
    data: Array<Partial<DTO.IDictionaryItemDTO>>,
  ): Promise<Contracts.Result<boolean>> {
    return this._context.createStoreDictionaryItems(propertyId, objectType, data).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'DynamicPropertyServices.createStoreDictionaryItems',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }
  createDictionaryItems(
    type: 'store' | 'catalog',
    data: Array<Partial<DTO.IDictionaryItemDTO>>,
    propertyId?: string,
    objectType?: Models.DynamicPropertyTypes,
  ): Promise<Contracts.Result<boolean>> {
    if (type === 'store' && propertyId && objectType)
      return this.createStoreDictionaryItems(propertyId, objectType, data);
    else {
      const newData = data.map(item => {
        return {
          ...item,
          propertyId: propertyId,
        };
      });
      return this.createCatalogDictionaryItems(newData);
    }
  }
  createCatalogDictionaryItems(
    data: Array<Partial<DTO.ICatalogDictionaryItemDTO>>,
  ): Promise<Contracts.Result<boolean>> {
    return this._context.createCatalogDictionaryItems(data).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'DynamicPropertyServices.createCatalogDictionaryItems',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }
  deleteDictionaryItem(
    dictionaryId: string,
    type: 'store' | 'catalog',
    propertyId?: string,
    objectType?: Models.DynamicPropertyTypes,
  ): Promise<Contracts.Result<boolean>> {
    if (type === 'store' && propertyId && objectType)
      return this.deleteStoreDictionaryItem(propertyId, objectType, dictionaryId);
    else return this.deleteCatalogDictionaryItem(dictionaryId);
  }

  searchCatalogDictionaryItems(
    filter: SearchCatalogDictionaryItemsFilterInputs,
  ): Promise<Contracts.Result<DTO.ISearchableDTO<Array<DTO.ICatalogDictionaryItemDTO>> | undefined>> {
    return this._context
      .searchCatalogDictionaryItems(filter as DomainModels.SearchCatalogDictionaryItemsFilterInputs)
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'DynamicPropertyServices.searchCatalogDictionaryItems',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.ICatalogDictionaryItemDTO>> | undefined>;
        } else {
          return { data: result.data } as Contracts.Result<
            DTO.ISearchableDTO<Array<DTO.ICatalogDictionaryItemDTO>> | undefined
          >;
        }
      });
  }

  searchDynamicProperties(
    filter: SearchDynamicPropertiesFilterInputs,
  ): Promise<Contracts.Result<DTO.ISearchableDTO<Array<DTO.IDynamicPropertyDTO>> | undefined>> {
    return this._context
      .searchStoreDynamicProperties(filter as DomainModels.SearchDynamicPropertiesFilterInputs)
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'DynamicPropertyServices.searchStoreDynamicProperties',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IDynamicPropertyDTO>> | undefined>;
        } else {
          return { data: result.data } as Contracts.Result<
            DTO.ISearchableDTO<Array<DTO.IDynamicPropertyDTO>> | undefined
          >;
        }
      });
  }
  updateDynamicProperties = (
    data: Partial<DTO.IDynamicPropertyDTO> | Partial<DTO.ICatalogDynamicPropertyDTO>,
    type: 'store' | 'catalog',
  ) => {
    if (type === 'store') {
      return this.updateStoreDynamicProperties(data);
    } else {
      return this.updateCatalogDynamicProperties(data);
    }
  };

  deleteDynamicProperties = (
    objectType: Models.DynamicPropertyTypes,
    propertyId: string,
    type: 'store' | 'catalog',
  ) => {
    if (type === 'store') {
      return this.deleteStoreDynamicProperties(objectType, propertyId);
    } else {
      return this.deleteCatalogDynamicProperty(propertyId);
    }
  };

  createDynamicProperties = (
    data: Partial<DTO.IDynamicPropertyDTO> | Partial<DTO.ICatalogDynamicPropertyDTO>,
    type: 'store' | 'catalog',
  ) => {
    if (type === 'store') {
      return this.createStoreDynamicProperties(data as Partial<DTO.IDynamicPropertyDTO>);
    } else {
      return this.createCatalogDynamicProperties(data as Partial<DTO.ICatalogDynamicPropertyDTO>);
    }
  };
  getDynamicProperties = () => {
    return this._context.getDynamicProperties().then(result => {
      if (result.error) {
        return {
          error: {
            code: 'DynamicPropertyServices.getDynamicProperties',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<Array<string>>;
      } else {
        return {
          data: result.data,
        } as Contracts.Result<Array<string>>;
      }
    });
  };
  private searchStoreDictionaryItems(
    propertyId: string,
    objectType: Models.DynamicPropertyTypes,
  ): Promise<Contracts.Result<Array<DTO.IDictionaryItemDTO> | undefined>> {
    return this._context.searchDictionaryItems(propertyId, objectType).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'DynamicPropertyServices.searchDictionaryItems',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<Array<DTO.IDictionaryItemDTO> | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<Array<DTO.IDictionaryItemDTO> | undefined>;
      }
    });
  }
  private deleteStoreDictionaryItem(
    propertyId: string,
    objectType: Models.DynamicPropertyTypes,
    dictionaryId: string,
  ): Promise<Contracts.Result<boolean>> {
    return this._context.deleteStoreDictionaryItem(propertyId, objectType, dictionaryId).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'DynamicPropertyServices.deleteStoreDictionaryItem',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }

  private deleteCatalogDictionaryItem(dictionaryId: string): Promise<Contracts.Result<boolean>> {
    return this._context.deleteCatalogDictionaryItem(dictionaryId).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'DynamicPropertyServices.deleteCatalogDictionaryItem',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }

  private deleteStoreDynamicProperties = (objectType: Models.DynamicPropertyTypes, propertyId: string) => {
    return this._context.deleteStoreDynamicProperties(objectType, propertyId).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'DynamicPropertyServices.deleteStoreDynamicProperties',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return {
          data: result.data,
        } as Contracts.Result<boolean>;
      }
    });
  };

  private deleteCatalogDynamicProperty = (propertyId: string) => {
    return this._context.deleteCatalogDynamicProperty(propertyId).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'DynamicPropertyServices.deleteCatalogDynamicProperty',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return {
          data: result.data,
        } as Contracts.Result<boolean>;
      }
    });
  };

  private updateStoreDynamicProperties = (data: Partial<DTO.IDynamicPropertyDTO>) => {
    return this._context.updateStoreDynamicProperties(data).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'DynamicPropertyServices.updateStoreDynamicProperties',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Models.Result<boolean>;
      } else {
        return {
          data: result.data,
        } as Models.Result<boolean>;
      }
    });
  };

  private updateCatalogDynamicProperties = (data: Partial<DTO.ICatalogDynamicPropertyDTO>) => {
    return this._context.updateCatalogDynamicProperty(data).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'DynamicPropertyServices.updateCatalogDynamicProperty',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Models.Result<boolean>;
      } else {
        return {
          data: result.data,
        } as Models.Result<boolean>;
      }
    });
  };

  private createStoreDynamicProperties = (data: Partial<DTO.IDynamicPropertyDTO>) => {
    return this._context.createDynamicProperties(data).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'DynamicPropertyServices.createDynamicProperties',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Models.Result<DTO.IDynamicPropertyDTO>;
      } else {
        return {
          data: result.data,
        } as Models.Result<DTO.IDynamicPropertyDTO>;
      }
    });
  };

  private createCatalogDynamicProperties = (data: Partial<DTO.ICatalogDynamicPropertyDTO>) => {
    return this._context.getNewCatalogDynamicProperty(data?.catalogId as string).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'DynamicPropertyServices.getNewCatalogDynamicProperty',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ICatalogDynamicPropertyDTO>;
      } else {
        return this.updateCatalogDynamicProperties({
          ...result.data,
          ...data,
        }).then(result => result as Contracts.Result<DTO.ICatalogDynamicPropertyDTO>);
      }
    });
  };
}
