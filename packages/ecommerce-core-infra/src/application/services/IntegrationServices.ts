import { IIntegrationService } from '../contracts';
import { Utils } from '../common';
import { Contracts, DTO } from '../types';

export class IntegrationServices extends IIntegrationService {
  protected setContext() {
    this._context = new this._repos.IntegrationRepository(
      this._client,
      this._configurations.selectedStoreId,
      this._configurations.selectedCatalogId,
      Utils.convertEnumToStr(this._configurations.defaultCultureName),
      Utils.convertEnumToStr(this._configurations.defaultCurrency),
      this._configurations.user?.id,
    );
  }

  sync(endpoint: string): Promise<Contracts.Result<any>> {
    return this._context.sync(endpoint).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'IntegrationServices.sync',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<any>;
      } else {
        return { data: result.data } as Contracts.Result<any>;
      }
    });
  }
}
