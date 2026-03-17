import { IRepositories, Models, Entities } from '../../../g-domain';
import GET_MENU from './documents/getMenuQueryDocument';

export class MenuRepository extends IRepositories.IEntityBaseRepository implements IRepositories.IMenuRepository {
  constructor(
    context: IRepositories.IClient,
    storeId?: string,
    cultureName?: string,
    userId?: string,
    currencyCode?: string,
    catalogId?: string,
  ) {
    super(context, storeId, cultureName, userId, currencyCode, catalogId);
  }
  getMenus = (keyword?: string): Promise<Models.Result<Array<Entities.MenuLinkListType>>> => {
    return this._context
      .get<Required<Pick<Entities.Query, 'menus'>>, Entities.MenuLinkListType>({
        query: GET_MENU,
        variables: {
          storeId: this.storeId,
          cultureName: this.cultureName,
          keyword,
        },
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'MenuRepository.getMenus',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Array<Entities.MenuLinkListType>>;
        } else {
          return { data: result.data.menus } as Models.Result<Array<Entities.MenuLinkListType>>;
        }
      });
  };
}
