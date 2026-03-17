import { IRepositories, Models } from '../../domain';
export class IntegrationRepository
  extends IRepositories.IEntityBaseRepository
  implements IRepositories.IIntegrationRepository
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

  sync = (endpoint: string): Promise<Models.Result<any>> => {
    return this._context
      .get<any>({
        segmentPath: endpoint,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'IntegrationRepository.sync',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<any>;
        } else {
          return {
            data: result.data,
          } as Models.Result<any>;
        }
      });
  };
}
