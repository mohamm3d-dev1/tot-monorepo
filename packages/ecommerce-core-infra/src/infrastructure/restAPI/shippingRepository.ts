import { IRepositories, Models, Entities } from '../../domain';
export class ShippingRepository
  extends IRepositories.IEntityBaseRepository
  implements IRepositories.IShippingRepository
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

  getShippingMethods = (): Promise<Models.Result<Array<Entities.ShippingMethod>>> => {
    return this._context
      .get<Array<Entities.ShippingMethod>>({
        segmentPath: this.apiEndpoints.shipping.list,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ShippingRepository.getShippingMethods',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Array<Entities.ShippingMethod>>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Array<Entities.ShippingMethod>>;
        }
      });
  };
}
