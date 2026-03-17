import _ from 'lodash';

import { Entities } from '../../domain';

import { ICustomerService } from '../contracts';
import { Utils } from '../common';
import { Contracts, DTO } from '../types';
import { SearchCustomerFilterInputs } from '../models';

export class CustomerServices extends ICustomerService {
  protected setContext() {
    this._context = new this._repos.CustomerRepository(
      this._client,
      this._configurations.selectedStoreId,
      this._configurations.selectedCatalogId,
      Utils.convertEnumToStr(this._configurations.defaultCultureName),
      Utils.convertEnumToStr(this._configurations.defaultCurrency),
      this._configurations.user?.id,
    );
  }

  searchCustomers(
    filter: SearchCustomerFilterInputs,
  ): Promise<Contracts.Result<DTO.ISearchableDTO<Array<DTO.ICustomerDTO>> | undefined>> {
    return this._context.searchCustomers(filter).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'CustomerServices.searchCustomers',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.ICustomerDTO>> | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.ICustomerDTO>> | undefined>;
      }
    });
  }

  addCustomer(data: Partial<DTO.ICustomerDTO>): Promise<Contracts.Result<DTO.ICustomerDTO | undefined>> {
    return this._context.addCustomer(data as Partial<Entities.Customer>).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'CustomerServices.addCustomer',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ICustomerDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ICustomerDTO | undefined>;
      }
    });
  }

  updateCustomer(data: Partial<DTO.ICustomerDTO>): Promise<Contracts.Result<DTO.ICustomerDTO | undefined>> {
    return this._context.updateCustomer(data as Partial<Entities.Customer>).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'CustomerServices.updateCustomer',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ICustomerDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ICustomerDTO | undefined>;
      }
    });
  }

  deleteCustomer(id: string): Promise<Contracts.Result<boolean>> {
    return this._context.deleteCustomer(id).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'CustomerServices.deleteCustomer',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }

  getCustomerDetails(id: string): Promise<Contracts.Result<DTO.ICustomerDTO>> {
    return this._context.getCustomerDetails(id).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'CustomerServices.getCustomerDetails',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ICustomerDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ICustomerDTO>;
      }
    });
  }
}
