import { IRepositories, Models, Entities, Common } from '../../domain';
export class ProductRepository extends IRepositories.IEntityBaseRepository implements IRepositories.IProductRepository {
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

  searchProducts = (
    filter: Models.SearchProductFilterInputs,
  ): Promise<Models.Result<Entities.SearchableEntity<Array<Entities.Product>> | undefined>> => {
    return this._context
      .post<Array<Entities.SearchableEntity<Array<Entities.Product>>> | undefined>({
        segmentPath: this.apiEndpoints.products.list,
        data: filter,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ProductRepository.searchProducts',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.SearchableEntity<Array<Entities.Product>> | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.SearchableEntity<Array<Entities.Product>> | undefined>;
        }
      });
  };

  getProduct = (id: string, responseGroup?: string): Promise<Models.Result<Entities.Product>> => {
    return this._context
      .get<Entities.Product>({
        segmentPath: `${this.apiEndpoints.products.details.replace(':id', id)}${Common.generateQueryString({ respGroup: responseGroup })}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ProductRepository.getProduct',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Product>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.Product>;
        }
      });
  };

  addProduct = (data: Partial<Entities.Product>): Promise<Models.Result<Entities.Product | undefined>> => {
    return this._context
      .post<Entities.Product | undefined>({
        segmentPath: this.apiEndpoints.products.create,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ProductRepository.addProduct',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Product | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.Product | undefined>;
        }
      });
  };

  updateProduct = (data: Partial<Entities.Product>): Promise<Models.Result<Entities.Product | undefined>> => {
    return this._context
      .post<Entities.Product | undefined>({
        segmentPath: this.apiEndpoints.products.update,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ProductRepository.updateProduct',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Product | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.Product | undefined>;
        }
      });
  };

  deleteProduct = (id: string): Promise<Models.Result<boolean>> => {
    return this._context
      .delete<any>({
        segmentPath: `${this.apiEndpoints.products.delete}${Common.generateQueryString({ ids: id })}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ProductRepository.deleteProduct',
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

  getCatalogProductProperties = (catalogId: string): Promise<Models.Result<Entities.Product>> => {
    return this._context
      .get<Entities.Product>({
        segmentPath: this.apiEndpoints.products.catalogProductProperties.replace(':id', catalogId),
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ProductRepository.getCatalogProductProperties',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Product>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.Product>;
        }
      });
  };
}
