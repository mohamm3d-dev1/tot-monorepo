import { IRepositories, Models, Entities } from '../../domain';
export class StoreRepository extends IRepositories.IEntityBaseRepository implements IRepositories.IStoreRepository {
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

  searchStores = (
    filter: Models.SearchStoreFilterInputs,
  ): Promise<Models.Result<Entities.SearchableEntity<Array<Entities.Store>> | undefined>> => {
    return this._context
      .post<Array<Entities.SearchableEntity<Array<Entities.Store>>> | undefined>({
        segmentPath: this.apiEndpoints.stores.list,
        data: filter,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'StoreRepository.searchStores',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.SearchableEntity<Array<Entities.Store>> | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.SearchableEntity<Array<Entities.Store>> | undefined>;
        }
      });
  };

  getStore = (id: string): Promise<Models.Result<Entities.Store> | undefined> => {
    return this._context
      .get<Entities.Store | undefined>({
        segmentPath: this.apiEndpoints.stores.details.replace(':id', id),
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'StoreRepository.getStore',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Store> | undefined;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.Store> | undefined;
        }
      });
  };
}
