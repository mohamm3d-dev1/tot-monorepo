import { IRepositories, Models, Entities } from '../../domain';
export class DynamicPropertyRepository
  extends IRepositories.IEntityBaseRepository
  implements IRepositories.IDynamicPropertyRepository
{
  constructor(
    context: IRepositories.IClient,
    storeId?: string,
    catalogId?: string,
    cultureName?: string,
    currencyCode?: string,
    userId?: string,
  ) {
    super(context, storeId, catalogId, cultureName, currencyCode, userId);
  }
  searchDictionaryItems = (
    propertyId: string,
    objectType: Models.DynamicPropertyTypes,
  ): Promise<Models.Result<Array<Entities.DictionaryItem> | undefined>> => {
    return this._context
      .get<Array<Entities.DictionaryItem> | undefined>({
        segmentPath: this.apiEndpoints.dynamicProperties.dictionaryItems
          .replace(':objectType', objectType)
          .replace(':propertyId', propertyId),
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'DynamicPropertyRepository.searchDictionaryItems',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Array<Entities.DictionaryItem> | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Array<Entities.DictionaryItem> | undefined>;
        }
      });
  };
  createStoreDictionaryItems = (
    propertyId: string,
    objectType: Models.DynamicPropertyTypes,
    data: Array<Partial<Entities.DictionaryItem>>,
  ): Promise<Models.Result<boolean>> => {
    return this._context
      .post<boolean>({
        segmentPath: this.apiEndpoints.dynamicProperties.dictionaryItems
          .replace(':objectType', objectType)
          .replace(':propertyId', propertyId),
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'DynamicPropertyRepository.createStoreDictionaryItems',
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
  createCatalogDictionaryItems = (
    data: Array<Partial<Entities.CatalogDictionaryItem>>,
  ): Promise<Models.Result<boolean>> => {
    return this._context
      .post<string>({
        segmentPath: this.apiEndpoints.dynamicProperties.createCatalogDictionaryItems,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'DynamicPropertyRepository.createCatalogDictionaryItems',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<boolean>;
        } else {
          return {
            data: result.data === '' ? true : false,
          } as Models.Result<boolean>;
        }
      });
  };
  deleteStoreDictionaryItem = (
    propertyId: string,
    objectType: Models.DynamicPropertyTypes,
    dictionaryId: string,
  ): Promise<Models.Result<boolean>> => {
    return this._context
      .delete<boolean>({
        segmentPath: `${this.apiEndpoints.dynamicProperties.deleteDictionaryItem
          .replace(':objectType', objectType)
          .replace(':propertyId', propertyId)}?ids=${dictionaryId}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'DynamicPropertyRepository.deleteStoreDictionaryItem',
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
  deleteCatalogDictionaryItem = (dictionaryId: string): Promise<Models.Result<boolean>> => {
    return this._context
      .delete<string>({
        segmentPath: `${this.apiEndpoints.dynamicProperties.deleteCatalogDictionaryItem}?ids=${dictionaryId}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'DynamicPropertyRepository.deleteCatalogDictionaryItem',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<boolean>;
        } else {
          return {
            data: result.data === '' ? true : false,
          } as Models.Result<boolean>;
        }
      });
  };

  searchCatalogDictionaryItems = (
    filter: Models.SearchCatalogDictionaryItemsFilterInputs,
  ): Promise<Models.Result<Entities.SearchableEntity<Array<Entities.CatalogDictionaryItem>> | undefined>> => {
    return this._context
      .post<Entities.SearchableEntity<Array<Entities.CatalogDictionaryItem>> | undefined>({
        segmentPath: this.apiEndpoints.dynamicProperties.catalogDictionaryItemsSearch,
        data: filter,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'DynamicPropertyRepository.searchCatalogDictionaryItems',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.SearchableEntity<Array<Entities.CatalogDictionaryItem>> | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.SearchableEntity<Array<Entities.CatalogDictionaryItem>> | undefined>;
        }
      });
  };

  searchStoreDynamicProperties = (
    filter: Models.SearchDynamicPropertiesFilterInputs,
  ): Promise<Models.Result<Entities.SearchableEntity<Array<Entities.DynamicProperty>> | undefined>> => {
    return this._context
      .post<Entities.SearchableEntity<Array<Entities.DynamicProperty>> | undefined>({
        segmentPath: this.apiEndpoints.dynamicProperties.search,
        data: filter,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'DynamicPropertyRepository.searchStoreDynamicProperties',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.SearchableEntity<Array<Entities.DynamicProperty>> | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.SearchableEntity<Array<Entities.DynamicProperty>> | undefined>;
        }
      });
  };

  deleteStoreDynamicProperties = (objectType: Models.DynamicPropertyTypes, propertyId: string) => {
    return this._context
      .delete<boolean>({
        segmentPath: `${this.apiEndpoints.dynamicProperties.delete.replace(':objectType', objectType).replace(':propertyId', propertyId)}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'DynamicPropertyRepository.deleteStoreDynamicProperties',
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

  updateStoreDynamicProperties = (data: Partial<Entities.DynamicProperty>) => {
    return this._context
      .put<boolean>({
        segmentPath: `${this.apiEndpoints.dynamicProperties.update.replace(':objectType', data.objectType!).replace(':propertyId', data.id!)}`,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'DynamicPropertyRepository.deleteDynamicProperties',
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
  createDynamicProperties = (data: Partial<Entities.DynamicProperty>) => {
    return this._context
      .post<Entities.DynamicProperty>({
        segmentPath: `${this.apiEndpoints.dynamicProperties.create.replace(':objectType', data.objectType!)}`,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'DynamicPropertyRepository.createDynamicProperties',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.DynamicProperty>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.DynamicProperty>;
        }
      });
  };

  getDynamicProperties = () => {
    return this._context
      .get<Array<string>>({
        segmentPath: this.apiEndpoints.dynamicProperties.list,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'DynamicPropertyRepository.getDynamicProperties',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Array<string>>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Array<string>>;
        }
      });
  };

  getNewCatalogDynamicProperty = (catalogId: string) => {
    return this._context
      .get<Entities.CatalogDynamicProperty>({
        segmentPath: this.apiEndpoints.dynamicProperties.getNewCatalog.replace(':catalogId', catalogId),
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'DynamicPropertyRepository.getNewCatalogDynamicProperty',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.CatalogDynamicProperty>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.CatalogDynamicProperty>;
        }
      });
  };

  updateCatalogDynamicProperty = (data: Partial<Entities.CatalogDynamicProperty>) => {
    return this._context
      .post<boolean>({
        segmentPath: `${this.apiEndpoints.dynamicProperties.updateCatalogDynamicProperty}?id=${data.catalogId}`,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'DynamicPropertyRepository.updateCatalogDynamicProperty',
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

  deleteCatalogDynamicProperty = (propertyId: string) => {
    return this._context
      .delete<boolean>({
        segmentPath: `${this.apiEndpoints.dynamicProperties.deleteCatalogDynamicProperty}?doDeleteValues=false&id=${propertyId}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'DynamicPropertyRepository.deleteCatalogDynamicProperty',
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
}
