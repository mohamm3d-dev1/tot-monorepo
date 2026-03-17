import { IRepositories, Models, Entities } from '../../domain';
export class CatalogRepository extends IRepositories.IEntityBaseRepository implements IRepositories.ICatalogRepository {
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

  searchCatalogs = (
    filter: Models.SearchCatalogFilterInputs,
  ): Promise<Models.Result<Entities.SearchableEntity<Array<Entities.Catalog>> | undefined>> => {
    return this._context
      .post<Array<Entities.SearchableEntity<Array<Entities.Catalog>>> | undefined>({
        segmentPath: this.apiEndpoints.catalogs.list,
        data: filter,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CatalogRepository.searchCatalogs',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.SearchableEntity<Array<Entities.Catalog>> | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.SearchableEntity<Array<Entities.Catalog>> | undefined>;
        }
      });
  };

  addCatalog = (data: Partial<Entities.Catalog>): Promise<Models.Result<Entities.Catalog | undefined>> => {
    return this._context
      .post<Entities.Catalog | undefined>({
        segmentPath: this.apiEndpoints.catalogs.create,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CatalogRepository.addCatalog',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Catalog | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.Catalog | undefined>;
        }
      });
  };

  getCatalog = (id: string): Promise<Models.Result<Entities.Catalog | undefined>> => {
    return this._context
      .get<Entities.Catalog | undefined>({
        segmentPath: this.apiEndpoints.catalogs.details.replace(':id', id),
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CatalogRepository.getCatalog',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Catalog | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.Catalog | undefined>;
        }
      });
  };

  updateCatalog = (data: Partial<Entities.Catalog>): Promise<Models.Result<Entities.Catalog | undefined>> => {
    return this._context
      .put<Entities.Catalog | undefined>({
        segmentPath: this.apiEndpoints.catalogs.update,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CatalogRepository.updateCatalog',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Catalog | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.Catalog | undefined>;
        }
      });
  };

  deleteCatalog = (id: string): Promise<Models.Result<boolean>> => {
    return this._context
      .delete<boolean>({
        segmentPath: `${this.apiEndpoints.catalogs.delete}${id}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CatalogRepository.deleteCatalog',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<boolean>;
        } else {
          return {
            data: !!result.data,
          } as Models.Result<boolean>;
        }
      });
  };

  createVideo = (data: Partial<Models.AddVideoInputs>): Promise<Models.Result<Entities.Video | undefined>> => {
    return this._context
      .post<Entities.Video | undefined>({
        segmentPath: this.apiEndpoints.catalogs.createVideo,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CatalogRepository.createVideo',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Video | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.Video | undefined>;
        }
      });
  };

  addVideo = (data: Array<Partial<Entities.Video>>): Promise<Models.Result<Entities.Video | undefined>> => {
    return this._context
      .post<Array<Partial<Entities.Video>> | undefined>({
        segmentPath: this.apiEndpoints.catalogs.addVideo,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CatalogRepository.addVideo',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Video | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.Video | undefined>;
        }
      });
  };

  addCatalogListEntryLinks = (data: Partial<Entities.ListEntryLink>): Promise<Models.Result<boolean>> => {
    return this._context
      .post<Partial<Entities.ListEntryLink>>({
        segmentPath: this.apiEndpoints.catalogs.listEntryLinks,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CatalogRepository.addCatalogListEntryLinks',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<boolean>;
        } else {
          return {
            data: result.status === 200 ? true : false,
          } as Models.Result<boolean>;
        }
      });
  };

  deleteCatalogListEntryLinks = (data: Array<Partial<Entities.ListEntryLink>>): Promise<Models.Result<boolean>> => {
    return this._context
      .post<boolean>({
        segmentPath: this.apiEndpoints.catalogs.deleteListEntryLink,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CatalogRepository.deleteCatalogListEntryLinks',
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

  searchVideos = (
    filter: Models.SearchVideoFilterInputs,
  ): Promise<Models.Result<Entities.SearchableEntity<Array<Entities.Video>> | undefined>> => {
    return this._context
      .post<Array<Entities.SearchableEntity<Array<Entities.Video>>> | undefined>({
        segmentPath: this.apiEndpoints.catalogs.searchVideo,
        data: filter,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CatalogRepository.searchCatalogs',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.SearchableEntity<Array<Entities.Video>> | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.SearchableEntity<Array<Entities.Video>> | undefined>;
        }
      });
  };

  deleteVideo = (id: string): Promise<Models.Result<boolean>> => {
    return this._context
      .delete<boolean>({
        segmentPath: `${this.apiEndpoints.catalogs.deleteVideo}?ids=${id}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CatalogRepository.deleteVideo',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<boolean>;
        } else {
          return {
            data: result.status === 204 ? true : false,
          } as Models.Result<boolean>;
        }
      });
  };

  createCatalogProperty = (id: string): Promise<Models.Result<Entities.CatalogDynamicProperty>> => {
    return this._context
      .get<Entities.CatalogDynamicProperty>({
        segmentPath: this.apiEndpoints.catalogs.createCatalogProperty.replace(':id', id),
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CatalogRepository.createCatalogProperty',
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
}
