import { Models } from '../../domain';
import { Utils } from '../common';
import { IListEntryService } from '../contracts';
import { Contracts, DTO } from '../types';

export class ListEntryServices extends IListEntryService {
  protected setContext() {
    this._context = new this._repos.ListEntryRepository(
      this._client,
      this._configurations.selectedStoreId,
      this._configurations.selectedCatalogId,
      Utils.convertEnumToStr(this._configurations.defaultCultureName),
      Utils.convertEnumToStr(this._configurations.defaultCurrency),
      this._configurations.user?.id,
    );
  }

  searchListEntries(
    filter: Models.SearchListEntryFilterInputs,
  ): Promise<Contracts.Result<DTO.IListEntrySearchResultDTO>> {
    return this._context.searchListEntries(filter).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'ListEntryServices.searchListEntries',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IListEntrySearchResultDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IListEntrySearchResultDTO>;
      }
    });
  }
}
