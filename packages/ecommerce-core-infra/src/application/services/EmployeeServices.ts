import _ from 'lodash';

import { Entities } from '../../domain';

import { IEmployeeService } from '../contracts';
import { Utils } from '../common';
import { Contracts, DTO } from '../types';
import { SearchEmployeeFilterInputs } from '../models';

export class EmployeeServices extends IEmployeeService {
  protected setContext() {
    this._context = new this._repos.EmployeeRepository(
      this._client,
      this._configurations.selectedStoreId,
      this._configurations.selectedCatalogId,
      Utils.convertEnumToStr(this._configurations.defaultCultureName),
      Utils.convertEnumToStr(this._configurations.defaultCurrency),
      this._configurations.user?.id,
    );
  }
  searchEmployees(
    filter: SearchEmployeeFilterInputs,
  ): Promise<Contracts.Result<DTO.ISearchableDTO<Array<DTO.IEmployeeDTO>> | undefined>> {
    return this._context.searchEmployees({ ...filter, memberType: 'Employee', deepSearch: true }).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'EmployeeServices.searchEmployees',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IEmployeeDTO>> | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IEmployeeDTO>> | undefined>;
      }
    });
  }

  addEmployee(data: Partial<DTO.IEmployeeDTO>): Promise<Contracts.Result<DTO.IEmployeeDTO | undefined>> {
    return this._context.addEmployee(data as Partial<Entities.Employee>).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'EmployeeServices.addEmployee',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IEmployeeDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IEmployeeDTO | undefined>;
      }
    });
  }

  updateEmployee(data: Partial<DTO.IEmployeeDTO>): Promise<Contracts.Result<DTO.IEmployeeDTO | undefined>> {
    return this._context.updateEmployee(data as Partial<Entities.Employee>).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'EmployeeServices.updateEmployee',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IEmployeeDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IEmployeeDTO | undefined>;
      }
    });
  }

  deleteEmployee(id: string): Promise<Contracts.Result<boolean>> {
    return this._context.deleteEmployee(id).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'EmployeeServices.deleteEmployee',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }

  getEmployeeDetails(id: string): Promise<Contracts.Result<DTO.IEmployeeDTO>> {
    return this._context.getEmployeeDetails(id).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'EmployeeServices.getEmployeeDetails',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IEmployeeDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IEmployeeDTO>;
      }
    });
  }
}
