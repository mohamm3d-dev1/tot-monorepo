import { IRepositories, Models, Entities } from '../../domain';
export class CartRepository extends IRepositories.IEntityBaseRepository implements IRepositories.ICartRepository {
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

  searchCarts = (
    filter: Models.SearchCartFilterInputs,
  ): Promise<Models.Result<Entities.SearchableEntity<Array<Entities.Cart>> | undefined>> => {
    return this._context
      .post<Array<Entities.SearchableEntity<Array<Entities.Cart>>> | undefined>({
        segmentPath: this.apiEndpoints.carts.list,
        data: filter,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CartRepository.searchCarts',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.SearchableEntity<Array<Entities.Cart>> | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.SearchableEntity<Array<Entities.Cart>> | undefined>;
        }
      });
  };

  getCartDetails = (id: string): Promise<Models.Result<Entities.Cart>> => {
    return this._context
      .get<Entities.Cart>({
        segmentPath: this.apiEndpoints.carts.details.replace(':id', id),
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CartRepository.getCartDetails',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Cart>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.Cart>;
        }
      });
  };
}
