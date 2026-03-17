import { IRepositories, Models, Entities, Common } from '../../domain';
export class CustomerRepository
  extends IRepositories.IEntityBaseRepository
  implements IRepositories.ICustomerRepository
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

  searchCustomers = (
    filter: Models.SearchCustomerFilterInputs,
  ): Promise<Models.Result<Entities.SearchableEntity<Array<Entities.Customer>> | undefined>> => {
    return this._context
      .post<Array<Entities.SearchableEntity<Array<Entities.Customer>>> | undefined>({
        segmentPath: this.apiEndpoints.customers.list,
        data: filter,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CustomerRepository.searchCustomers',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.SearchableEntity<Array<Entities.Customer>> | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.SearchableEntity<Array<Entities.Customer>> | undefined>;
        }
      });
  };

  addCustomer = (data: Partial<Entities.Customer>): Promise<Models.Result<Entities.Customer | undefined>> => {
    return this._context
      .post<Entities.Customer | undefined>({
        segmentPath: this.apiEndpoints.customers.create,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CustomerRepository.addCustomer',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Customer | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.Customer | undefined>;
        }
      });
  };

  updateCustomer = (data: Partial<Entities.Customer>): Promise<Models.Result<Entities.Customer | undefined>> => {
    return this._context
      .put<Entities.Customer | undefined>({
        segmentPath: this.apiEndpoints.customers.update,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CustomerRepository.updateCustomer',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Customer | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.Customer | undefined>;
        }
      });
  };

  deleteCustomer = (id: string): Promise<Models.Result<boolean>> => {
    return this._context
      .delete<boolean>({
        segmentPath: `${this.apiEndpoints.customers.delete}${Common.generateQueryString({ ids: id })}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CustomerRepository.deleteCustomer',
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

  getCustomerDetails = (id: string): Promise<Models.Result<Entities.Customer>> => {
    return this._context
      .get<Entities.Customer>({
        segmentPath: this.apiEndpoints.customers.details.replace(':id', id),
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CustomerRepository.getCustomerDetails',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Customer>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.Customer>;
        }
      });
  };
}
