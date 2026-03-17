import { IAccountService } from '../contracts';
import { Utils } from '../common';
import { Contracts, DTO } from '../types';

export class AccountServices extends IAccountService {
  protected setContext() {
    this._context = new this._repos.AccountRepository(
      this._client,
      this._configurations.selectedStoreId,
      this._configurations.selectedCatalogId,
      Utils.convertEnumToStr(this._configurations.defaultCultureName),
      Utils.convertEnumToStr(this._configurations.defaultCurrency),
      this._configurations.user?.id,
    );
  }

  login(username: string, password: string): Promise<Contracts.Result<DTO.IConnectTokenDTO>> {
    return this._context.getToken(username, password).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'AccountServices.login',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IConnectTokenDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IConnectTokenDTO>;
      }
    });
  }
}
