import { IRepositories, Models, Entities } from '../../g-domain';

import { GraphQLClient } from './graphqlClient';

export class StoreRepository extends IRepositories.IEntityBaseRepository implements IRepositories.IStoreRepository {
  private _restClient = (this._context as GraphQLClient)._restContext;
  constructor(
    context: IRepositories.IClient,
    storeId?: string,
    catalogId?: string,
    cultureName?: string,
    currencyCode?: string,
    userId?: string,
    apiKey?: string,
  ) {
    super(context, storeId, catalogId, cultureName, currencyCode, userId, apiKey);
  }

  getStoreInfo = (): Promise<Models.Result<Entities.Store>> => {
    return this._restClient
      .get<Entities.Store>({
        segmentPath: `api/stores/${this.storeId}`,
        headers: {
          api_key: this.apiKey,
        },
      })
      .then(result => {
        if (result.data) {
          return { data: result.data } as Models.Result<Entities.Store>;
        } else {
          return {
            error: {
              code: 'StoreRepository.getStoreInfo',
              message: result.error.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Store>;
        }
      });
  };
}
