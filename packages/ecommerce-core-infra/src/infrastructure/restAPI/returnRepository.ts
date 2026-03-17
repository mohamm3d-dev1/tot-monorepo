import { IRepositories, Models, Entities } from '../../domain';
export class ReturnRepository extends IRepositories.IEntityBaseRepository implements IRepositories.IReturnRepository {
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

  searchReturns = (
    filter: Models.SearchReturnsFilterInputs,
  ): Promise<Models.Result<Entities.SearchableEntity<Array<Entities.Return>> | undefined>> => {
    return this._context
      .post<Array<Entities.SearchableEntity<Array<Entities.Return>>> | undefined>({
        segmentPath: this.apiEndpoints.returns.list,
        data: filter,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReturnRepository.searchReturns',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.SearchableEntity<Array<Entities.Return>> | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.SearchableEntity<Array<Entities.Return>> | undefined>;
        }
      });
  };
}
