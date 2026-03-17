import _ from 'lodash';

import { IReturnService } from '../contracts';
import { Utils } from '../common';
import { Contracts, DTO, Models } from '../types';
import { SearchReturnsFilterInputs } from '../models';

export class ReturnServices extends IReturnService {
  protected setContext() {
    this._context = new this._repos.ReturnRepository(
      this._client,
      this._configurations.selectedStoreId,
      this._configurations.selectedCatalogId,
      Utils.convertEnumToStr(this._configurations.defaultCultureName),
      Utils.convertEnumToStr(this._configurations.defaultCurrency),
      this._configurations.user?.id,
    );
  }

  searchReturns(
    filter: SearchReturnsFilterInputs,
  ): Promise<Contracts.Result<DTO.ISearchableDTO<Array<DTO.IReturnDTO>> | undefined>> {
    return this._context.searchReturns(filter).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'ReturnServices.searchReturns',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IReturnDTO>> | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IReturnDTO>> | undefined>;
      }
    });
  }
}
