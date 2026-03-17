import { IShippingService } from '../contracts';
import { Utils } from '../common';
import { Contracts, DTO } from '../types';

export class ShippingServices extends IShippingService {
  protected setContext() {
    this._context = new this._repos.ShippingRepository(
      this._client,
      this._configurations.selectedStoreId,
      this._configurations.selectedCatalogId,
      Utils.convertEnumToStr(this._configurations.defaultCultureName),
      Utils.convertEnumToStr(this._configurations.defaultCurrency),
      this._configurations.user?.id,
    );
  }

  getShippingMethods(): Promise<Contracts.Result<Array<DTO.IShippingMethodDTO>>> {
    return this._context.getShippingMethods().then(result => {
      if (result.error) {
        return {
          error: {
            code: 'ShippingServices.getShippingMethods',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<Array<DTO.IShippingMethodDTO>>;
      } else {
        return { data: result.data } as Contracts.Result<Array<DTO.IShippingMethodDTO>>;
      }
    });
  }
}
