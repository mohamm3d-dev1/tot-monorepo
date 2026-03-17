import { IRepositories, Models, Entities } from '../../domain';

export class ListEntryRepository
  extends IRepositories.IEntityBaseRepository
  implements IRepositories.IListEntryRepository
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

  searchListEntries = (
    filter: Models.SearchListEntryFilterInputs,
  ): Promise<Models.Result<Entities.ListEntrySearchResult>> => {
    return this._context
      .post<Entities.ListEntrySearchResult>({
        segmentPath: this.apiEndpoints.listEntries.list,
        data: filter,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ListEntryRepository.searchListEntries',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.ListEntrySearchResult>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.ListEntrySearchResult>;
        }
      });
  };
}
