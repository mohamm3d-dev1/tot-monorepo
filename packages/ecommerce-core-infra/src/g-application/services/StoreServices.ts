import { ISEOService, IStoreService } from '../contracts';
import { Utils } from '../common';
import { Contracts, DTO } from '../types';

export class StoreServices extends IStoreService {
  protected setContext() {
    this._context = new this._repos.StoreRepository(
      this._client,
      this._configurations.selectedStoreId,
      this._configurations.selectedCatalogId,
      Utils.convertEnumToStr(this._configurations.defaultCultureName),
      Utils.convertEnumToStr(this._configurations.defaultCurrency),
      this._configurations.user?.id,
      this._configurations.apiKey,
    );
  }

  getStoreInfo(): Promise<Contracts.Result<DTO.IStoreDTO>> {
    return this._context.getStoreInfo().then(result => result as unknown as Contracts.Result<DTO.IStoreDTO>);
  }
}
