import _ from 'lodash';

import { IUserService } from '../contracts';
import { Utils } from '../common';
import { Contracts, DTO } from '../types';
import { ResetUserPasswordInputs, SearchUserFilterInputs } from '../models';

export class UserServices extends IUserService {
  protected setContext() {
    this._context = new this._repos.UserRepository(
      this._client,
      this._configurations.selectedStoreId,
      this._configurations.selectedCatalogId,
      Utils.convertEnumToStr(this._configurations.defaultCultureName),
      Utils.convertEnumToStr(this._configurations.defaultCurrency),
      this._configurations.user?.id,
    );
  }

  searchUsers(
    filter: SearchUserFilterInputs,
  ): Promise<Contracts.Result<DTO.ISearchableDTO<Array<DTO.ISecurityUserDTO>> | undefined>> {
    return this._context.searchUsers(filter).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'UserServices.searchUsers',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.ISecurityUserDTO>> | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.ISecurityUserDTO>> | undefined>;
      }
    });
  }

  addUser(data: Partial<DTO.ISecurityUserDTO>): Promise<Contracts.Result<boolean>> {
    return this._context.addUser(data).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'UserServices.addUser',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }

  updateUser(data: Partial<DTO.IUserDTO>): Promise<Contracts.Result<boolean>> {
    return this._context.updateUser(data).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'UserServices.updateUser',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }

  deleteUser(name: string): Promise<Contracts.Result<boolean>> {
    return this._context.deleteUser(name).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'UserServices.deleteUser',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }

  resetUserPassword(data: ResetUserPasswordInputs, userName: string): Promise<Contracts.Result<boolean>> {
    return this._context.resetUserPassword(data, userName).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'UserServices.resetUserPassword',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }

  getUserDetailsById(id: string): Promise<Contracts.Result<DTO.ISecurityUserDTO>> {
    return this._context.getUserDetailsById(id).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'UserServices.getUserDetails',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISecurityUserDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISecurityUserDTO>;
      }
    });
  }
  updateUserLock(id: string, lock: 'lock' | 'unlock'): Promise<Contracts.Result<boolean>> {
    return this._context.updateUserLock(id, lock).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'UserServices.updateUserLock',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }

  isUserLocked(id: string): Promise<Contracts.Result<boolean>> {
    return this._context.isUserLocked(id).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'UserServices.isUserLocked',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }

  getUserDetailsByUsername(username: string): Promise<Contracts.Result<DTO.ISecurityUserDTO>> {
    return this._context.getUserDetailsByUsername(username).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'UserServices.getUserDetailsByUsername',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISecurityUserDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISecurityUserDTO>;
      }
    });
  }
}
