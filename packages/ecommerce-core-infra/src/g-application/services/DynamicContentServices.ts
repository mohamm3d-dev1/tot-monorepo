import { IDynamicContentService } from '../contracts';
import { Utils } from '../common';
import { Contracts ,DTO} from '../types';

export class DynamicContentServices extends IDynamicContentService {
  protected setContext() {
    this._context = new this._repos.DynamicContentRepository(
      this._client,
      this._configurations.selectedStoreId,
      this._configurations.selectedCatalogId,
      Utils.convertEnumToStr(this._configurations.defaultCultureName),
      Utils.convertEnumToStr(this._configurations.defaultCurrency),
      this._configurations.user?.id,
    );
  }
  getDynamicContent(
    placeholderName?: string,
    categoryId?: string,
    productId?: string,
  ): Promise<Contracts.Result<DTO.IDynamicContentConnectionDTO>> {
    return this._context.getDynamicContent(placeholderName, categoryId, productId).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'DynamicContentServices.getDynamicContent',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IDynamicContentConnectionDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IDynamicContentConnectionDTO>;
      }
    });
  }
}
