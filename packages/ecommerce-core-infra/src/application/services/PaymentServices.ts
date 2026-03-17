import { IPaymentService } from '../contracts';
import { Utils } from '../common';
import { Contracts, DTO } from '../types';
import { SearchNativePaymentFilterInputs } from '../models';

export class PaymentServices extends IPaymentService {
  protected setContext() {
    this._context = new this._repos.PaymentRepository(
      this._client,
      this._configurations.selectedStoreId,
      this._configurations.selectedCatalogId,
      Utils.convertEnumToStr(this._configurations.defaultCultureName),
      Utils.convertEnumToStr(this._configurations.defaultCurrency),
      this._configurations.user?.id,
    );
  }

  getPaymentMethods(): Promise<Contracts.Result<Array<DTO.IPaymentMethodDTO>>> {
    return this._context.getPaymentMethods().then(result => {
      if (result.error) {
        return {
          error: {
            code: 'PaymentServices.getPaymentMethods',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<Array<DTO.IPaymentMethodDTO>>;
      } else {
        return { data: result.data } as Contracts.Result<Array<DTO.IPaymentMethodDTO>>;
      }
    });
  }
  searchNativePaymentMethods(
    filter: SearchNativePaymentFilterInputs,
  ): Promise<Contracts.Result<DTO.ISearchableDTO<Array<DTO.IPaymentMethodDTO>>>> {
    return this._context.searchNativePaymentMethods(filter).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'PaymentServices.searchNativePaymentMethods',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IPaymentMethodDTO>>>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IPaymentMethodDTO>>>;
      }
    });
  }
  createNativePaymentMethods(data: Partial<DTO.IPaymentMethodDTO>): Promise<Contracts.Result<boolean>> {
    return this._context.createNativePaymentMethods(data).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'PaymentServices.createNativePaymentMethods',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }
  updateNativePaymentMethods(data: Partial<DTO.IPaymentMethodDTO>): Promise<Contracts.Result<boolean>> {
    return this._context.updateNativePaymentMethods(data).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'PaymentServices.updateNativePaymentMethods',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }
  deleteNativePaymentMethods(id: string): Promise<Contracts.Result<boolean>> {
    return this._context.deleteNativePaymentMethods(id).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'PaymentServices.deleteNativePaymentMethods',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }
}
