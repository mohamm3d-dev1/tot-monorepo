import { IMenuService } from '../contracts';
import { Utils } from '../common';
import { Contracts, DTO, Models } from '../types';

export class MenuServices extends IMenuService {
  protected setContext(): void {
    this._context = new this._repos.MenuRepository(
      this._client,
      this._configurations.selectedStoreId,
      this._configurations.selectedCatalogId,
      Utils.convertEnumToStr(this._configurations.defaultCultureName),
      Utils.convertEnumToStr(this._configurations.defaultCurrency),
      this._configurations.user?.id,
    );
  }
  getMenus(keyword?: string): Promise<Contracts.Result<Array<DTO.IMenuLinkListType>>> {
    return this._context.getMenus(keyword).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'MenuServices.getMenus',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<Array<DTO.IMenuLinkListType>>;
      } else {
        return result as Contracts.Result<Array<DTO.IMenuLinkListType>>;
      }
    });
  }
}
