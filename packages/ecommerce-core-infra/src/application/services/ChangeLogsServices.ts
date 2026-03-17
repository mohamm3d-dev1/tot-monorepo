import { IChangeLogsService } from '../contracts';
import { Utils } from '../common';
import { Contracts, DTO, Models } from '../types';

export class ChangeLogsServices extends IChangeLogsService {
  protected setContext() {
    this._context = new this._repos.ChangeLogRepository(
      this._client,
      this._configurations.selectedStoreId,
      this._configurations.selectedCatalogId,
      Utils.convertEnumToStr(this._configurations.defaultCultureName),
      Utils.convertEnumToStr(this._configurations.defaultCurrency),
      this._configurations.user?.id,
    );
  }

  searchChangeLogs(
    filter: Models.SearchChangeLogFilterInputs,
  ): Promise<Contracts.Result<DTO.ISearchableDTO<Array<DTO.IOperationLogDTO>>>> {
    return this._context.searchChangeLogs(filter).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'AccountServices.login',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IOperationLogDTO>>>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IOperationLogDTO>>>;
      }
    });
  }
}
