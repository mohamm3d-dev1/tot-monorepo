import _ from 'lodash';

import { IRoleService } from '../contracts';
import { Utils } from '../common';
import { Contracts, DTO } from '../types';
import { SearchRoleFilterInputs } from '../models';

export class RoleServices extends IRoleService {
  protected setContext() {
    this._context = new this._repos.RoleRepository(
      this._client,
      this._configurations.selectedStoreId,
      this._configurations.selectedCatalogId,
      Utils.convertEnumToStr(this._configurations.defaultCultureName),
      Utils.convertEnumToStr(this._configurations.defaultCurrency),
      this._configurations.user?.id,
    );
  }
  searchRoles(
    filter: SearchRoleFilterInputs,
  ): Promise<Contracts.Result<DTO.ISearchableDTO<Array<DTO.IRoleDTO>> | undefined>> {
    return this._context.searchRoles(filter).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'RoleServices.searchRoles',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IRoleDTO>> | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IRoleDTO>> | undefined>;
      }
    });
  }

  addRole(data: Partial<DTO.IRoleDTO>): Promise<Contracts.Result<boolean>> {
    return this._context.addRole(data).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'RoleServices.addRole',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }
  updateRole(data: Partial<DTO.IRoleDTO>): Promise<Contracts.Result<boolean>> {
    return this._context.updateRole(data).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'RoleServices.updateRole',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }

  deleteRole(id: string): Promise<Contracts.Result<boolean>> {
    return this._context.deleteRole(id).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'RoleServices.deleteRole',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }

  searchPermissions(): Promise<Contracts.Result<Array<DTO.IPermissionDTO> | undefined>> {
    return this._context.searchPermissions().then(result => {
      if (result.error) {
        return {
          error: {
            code: 'RoleServices.searchPermissions',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<Array<DTO.IPermissionDTO> | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<Array<DTO.IPermissionDTO> | undefined>;
      }
    });
  }

  getRoleDetails(roleName: string): Promise<Contracts.Result<DTO.IRoleDTO | undefined>> {
    return this._context.getRoleDetails(roleName).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'RoleServices.getRoleDetails',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IRoleDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IRoleDTO | undefined>;
      }
    });
  }
}
