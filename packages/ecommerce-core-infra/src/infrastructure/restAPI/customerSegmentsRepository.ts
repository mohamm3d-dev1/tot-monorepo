import { Entities, IRepositories, Models, Common } from '../../domain';

export class CustomerSegmentsRepository
  extends IRepositories.IEntityBaseRepository
  implements IRepositories.ICustomerSegmentsRepository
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

  searchCustomerSegments = (
    filter: Models.SearchCustomerSegmentsFilterInputs,
  ): Promise<Models.Result<Entities.SearchableEntity<Array<Entities.CustomerSegments>> | undefined>> => {
    return this._context
      .post<Array<Entities.SearchableEntity<Array<Entities.CustomerSegments>>> | undefined>({
        segmentPath: this.apiEndpoints.customerSegment.list,
        data: filter,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CustomerSegmentsRepository.searchCustomerSegments',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.SearchableEntity<Array<Entities.CustomerSegments>> | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.SearchableEntity<Array<Entities.CustomerSegments>> | undefined>;
        }
      });
  };

  addCustomerSegment = (
    data: Partial<Entities.CustomerSegments>,
  ): Promise<Models.Result<Entities.CustomerSegments | undefined>> => {
    return this._context
      .post<Entities.CustomerSegments | undefined>({
        segmentPath: this.apiEndpoints.customerSegment.create,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CustomerSegmentsRepository.addCustomerSegments',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.CustomerSegments | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.CustomerSegments | undefined>;
        }
      });
  };

  updateCustomerSegment = (
    data: Partial<Entities.CustomerSegments>,
  ): Promise<Models.Result<Entities.CustomerSegments | undefined>> => {
    return this._context
      .post<Entities.CustomerSegments | undefined>({
        segmentPath: this.apiEndpoints.customerSegment.update,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CustomerSegmentsRepository.updateCustomerSegments',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.CustomerSegments | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.CustomerSegments | undefined>;
        }
      });
  };

  deleteCustomerSegment = (id: string): Promise<Models.Result<boolean>> => {
    return this._context
      .delete<boolean>({
        segmentPath: `${this.apiEndpoints.customerSegment.delete}${Common.generateQueryString({ ids: id })}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CustomerSegmentRepositry.deleteCustomerSegment',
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
}
