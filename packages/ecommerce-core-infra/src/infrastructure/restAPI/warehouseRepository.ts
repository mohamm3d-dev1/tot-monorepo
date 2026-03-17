import { IRepositories, Models, Entities, Common } from '../../domain';
export class WarehouseRepository
  extends IRepositories.IEntityBaseRepository
  implements IRepositories.IWarehouseRepository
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

  searchWarehouses = (
    filter: Models.SearchWarehouseFilterInputs,
  ): Promise<Models.Result<Entities.SearchableEntity<Array<Entities.FulfillmentCenter>> | undefined>> => {
    return this._context
      .post<Array<Entities.SearchableEntity<Array<Entities.FulfillmentCenter>>> | undefined>({
        segmentPath: this.apiEndpoints.warehouses.list,
        data: filter,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'WarehouseRepository.searchWarehouses',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.SearchableEntity<Array<Entities.FulfillmentCenter>> | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.SearchableEntity<Array<Entities.FulfillmentCenter>> | undefined>;
        }
      });
  };

  addWarehouse = (
    data: Partial<Entities.FulfillmentCenter>,
  ): Promise<Models.Result<Entities.FulfillmentCenter | undefined>> => {
    return this._context
      .put<Entities.FulfillmentCenter | undefined>({
        segmentPath: this.apiEndpoints.warehouses.create,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'WarehouseRepository.addWarehouse',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.FulfillmentCenter | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.FulfillmentCenter | undefined>;
        }
      });
  };
  updateWarehouse = (
    data: Partial<Entities.FulfillmentCenter>,
  ): Promise<Models.Result<Entities.FulfillmentCenter | undefined>> => {
    return this._context
      .put<Entities.FulfillmentCenter | undefined>({
        segmentPath: this.apiEndpoints.warehouses.update,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'WarehouseRepository.updateWarehouse',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.FulfillmentCenter | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.FulfillmentCenter | undefined>;
        }
      });
  };

  deleteWarehouse = (id: string): Promise<Models.Result<boolean>> => {
    return this._context
      .delete<boolean>({
        segmentPath: `${this.apiEndpoints.warehouses.delete}${Common.generateQueryString({ ids: id })}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'WarehouseRepository.deleteWarehouse',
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

  getWarehouse = (id: string): Promise<Models.Result<Entities.FulfillmentCenter>> => {
    return this._context
      .get<Entities.FulfillmentCenter>({
        segmentPath: `${this.apiEndpoints.warehouses.details.replace(':id', id)}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'WarehouseRepository.getWarehouse',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.FulfillmentCenter>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.FulfillmentCenter>;
        }
      });
  };

  getProductFulfillmentCenters = (
    productId: string,
  ): Promise<Models.Result<Array<Entities.ProductFulfillmentCenter>>> => {
    return this._context
      .get<Array<Entities.ProductFulfillmentCenter>>({
        segmentPath: `${this.apiEndpoints.warehouses.productFFC.replace(':id', productId)}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'WarehouseRepository.getProductFulfillmentCenters',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Array<Entities.ProductFulfillmentCenter>>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Array<Entities.ProductFulfillmentCenter>>;
        }
      });
  };

  manageProductFulfillmentCenter = (
    productId: string,
    data: Partial<Entities.ProductFulfillmentCenter>,
  ): Promise<Models.Result<Entities.ProductFulfillmentCenter>> => {
    return this._context
      .put<Entities.ProductFulfillmentCenter>({
        segmentPath: `${this.apiEndpoints.warehouses.productFFC.replace(':id', productId)}`,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'WarehouseRepository.manageProductFulfillmentCenter',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.ProductFulfillmentCenter>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.ProductFulfillmentCenter>;
        }
      });
  };
}
