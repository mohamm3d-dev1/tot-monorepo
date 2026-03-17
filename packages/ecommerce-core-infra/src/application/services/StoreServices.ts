import { IStoreService } from '../contracts';
import { Utils } from '../common';
import { Contracts, DTO } from '../types';
import { SearchStoreFilterInputs } from '../models';

export class StoreServices extends IStoreService {
  protected setContext() {
    this._context = new this._repos.StoreRepository(
      this._client,
      this._configurations.selectedStoreId,
      this._configurations.selectedCatalogId,
      Utils.convertEnumToStr(this._configurations.defaultCultureName),
      Utils.convertEnumToStr(this._configurations.defaultCurrency),
      this._configurations.user?.id,
    );
  }

  searchStores(
    filter: SearchStoreFilterInputs,
  ): Promise<Contracts.Result<DTO.ISearchableDTO<Array<DTO.IStoreDTO>> | undefined>> {
    return this._context.searchStores(filter).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'StoreServices.searchStores',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IStoreDTO>> | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IStoreDTO>> | undefined>;
      }
    });
  }

  getStore(id: string): Promise<Contracts.Result<DTO.IStoreDTO> | undefined> {
    return this._context.getStore(id).then(result => {
      if (result?.error) {
        return {
          error: {
            code: 'StoreServices.getStore',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IStoreDTO> | undefined;
      } else {
        return { data: result?.data } as Contracts.Result<DTO.IStoreDTO> | undefined;
      }
    });
  }
}
