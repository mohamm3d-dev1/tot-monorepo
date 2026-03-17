import { IRepositories, Models, Entities, Common } from '../../domain';

export class OrderRepository extends IRepositories.IEntityBaseRepository implements IRepositories.IOrderRepository {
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

  searchOrders = (
    filter: Models.SearchOrderFilterInputs,
  ): Promise<Models.Result<Entities.SearchableEntity<Array<Entities.Order>> | undefined>> => {
    return this._context
      .post<Array<Entities.SearchableEntity<Array<Entities.Order>>> | undefined>({
        segmentPath: this.apiEndpoints.orders.list,
        data: filter,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'OrderRepository.searchOrders',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.SearchableEntity<Array<Entities.Order>> | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.SearchableEntity<Array<Entities.Order>> | undefined>;
        }
      });
  };

  updateOrder = (data: Partial<Entities.Order>): Promise<Models.Result<boolean>> => {
    return this._context
      .put<boolean>({
        segmentPath: this.apiEndpoints.orders.update,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'OrderRepository.updateOrder',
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

  deleteOrder = (id: string): Promise<Models.Result<boolean>> => {
    return this._context
      .delete<boolean>({
        segmentPath: `${this.apiEndpoints.orders.delete}${Common.generateQueryString({ ids: id })}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'OrderRepository.deleteOrder',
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

  recalculateOrder = (data: Partial<Entities.Order>): Promise<Models.Result<Entities.Order>> => {
    return this._context
      .put<Entities.Order>({
        segmentPath: this.apiEndpoints.orders.recalculate,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'OrderRepository.recalculateOrder',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Order>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.Order>;
        }
      });
  };

  getOrder = (id: string): Promise<Models.Result<Entities.Order>> => {
    return this._context
      .get<Entities.Order>({
        segmentPath: `${this.apiEndpoints.orders.details.replace(':id', id)}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'OrderRepository.getOrder',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Order>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.Order>;
        }
      });
  };
}
