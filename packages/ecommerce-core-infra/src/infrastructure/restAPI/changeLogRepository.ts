import { Entities, IRepositories, Models } from '../../domain';
export class ChangeLogRepository
  extends IRepositories.IEntityBaseRepository
  implements IRepositories.IChangeLogRepository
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

  searchChangeLogs = (
    filter: Models.SearchChangeLogFilterInputs,
  ): Promise<Models.Result<Entities.SearchableEntity<Array<Entities.OperationLog>>>> => {
    return this._context
      .post<any>({
        segmentPath: this.apiEndpoints.changeLogs.list,
        data: filter,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ChangeLogRepository.searchChangeLogs',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.SearchableEntity<Array<Entities.OperationLog>>>;
        } else {
          return {
            data: result.data.results ? result.data : { results: result.data },
          } as Models.Result<Entities.SearchableEntity<Array<Entities.OperationLog>>>;
        }
      });
  };
}
