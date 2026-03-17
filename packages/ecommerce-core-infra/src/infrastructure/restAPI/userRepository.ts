import { IRepositories, Models, Entities, Common } from '../../domain';
export class UserRepository extends IRepositories.IEntityBaseRepository implements IRepositories.IUserRepository {
  constructor(
    context: IRepositories.IClient,
    storeId?: string,
    catalogId?: string,
    cultureName?: string,
    currencyCode?: string,
    userId?: string,
  ) {
    super(context, storeId, catalogId, cultureName, currencyCode, userId);
  }

  searchUsers = (
    filter: Models.SearchUserFilterInputs,
  ): Promise<Models.Result<Entities.SearchableEntity<Array<Entities.SecurityUser>> | undefined>> => {
    return this._context
      .post<Array<Entities.SearchableEntity<Array<Entities.SecurityUser>>> | undefined>({
        segmentPath: this.apiEndpoints.users.list,
        data: filter,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'UserRepository.searchUsers',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.SearchableEntity<Array<Entities.SecurityUser>> | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.SearchableEntity<Array<Entities.SecurityUser>> | undefined>;
        }
      });
  };

  addUser = (data: Partial<Entities.SecurityUser>): Promise<Models.Result<boolean>> => {
    return this._context
      .post<any>({
        segmentPath: this.apiEndpoints.users.create,
        data: data,
      })
      .then(result => {
        if (result.error || result.data.succeeded === false) {
          return {
            error: {
              code: 'UserRepository.addUser',
              message: result.error?.message ?? 'Failed to add user',
              trace: [result.error, result.data.errors],
            },
          } as Models.Result<boolean>;
        } else {
          return {
            data: !!result.data,
          } as Models.Result<boolean>;
        }
      });
  };

  updateUser = (data: Partial<Entities.SecurityUser>): Promise<Models.Result<boolean>> => {
    return this._context
      .put<any>({
        segmentPath: this.apiEndpoints.users.update,
        data: data,
      })
      .then(result => {
        if (result.error || result.data.succeeded === false) {
          return {
            error: {
              code: 'UserRepository.updateUser',
              message: result.error?.message ?? 'Failed to update user',
              trace: [result.error, result.data.errors],
            },
          } as Models.Result<boolean>;
        } else {
          return {
            data: !!result.data,
          } as Models.Result<boolean>;
        }
      });
  };

  deleteUser = (name: string): Promise<Models.Result<boolean>> => {
    return this._context
      .delete<boolean>({
        segmentPath: `${this.apiEndpoints.users.delete}${Common.generateQueryString({ names: name })}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'UserRepository.deleteUser',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<boolean>;
        } else {
          return {
            data: !!result.data,
          } as Models.Result<boolean>;
        }
      });
  };

  resetUserPassword = (data: Models.ResetUserPasswordInputs, userName: string): Promise<Models.Result<boolean>> => {
    return this._context
      .post<any>({
        segmentPath: this.apiEndpoints.users.resetPassword.replace(':userName', userName),
        data: data,
      })
      .then(result => {
        if (result.error || result.data.succeeded === false) {
          return {
            error: {
              code: 'UserRepository.resetUserPassword',
              message: result.error?.message ?? 'Failed to reset user password',
              trace: [result.error, result.data.errors],
            },
          } as Models.Result<boolean>;
        } else {
          return {
            data: !!result.data,
          } as Models.Result<boolean>;
        }
      });
  };

  getUserDetailsById = (id: string): Promise<Models.Result<Entities.SecurityUser>> => {
    return this._context
      .get<Entities.SecurityUser>({
        segmentPath: this.apiEndpoints.users.detailsById.replace(':id', id),
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'UserRepository.getUserDetailsById',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.SecurityUser>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.SecurityUser>;
        }
      });
  };

  updateUserLock = (id: string, lock: 'lock' | 'unlock'): Promise<Models.Result<boolean>> => {
    return this._context
      .post<any>({
        segmentPath: this.apiEndpoints.users.lock.replace(':id', id).replace(':lock', lock),
      })
      .then(result => {
        if (result.error || result.data.succeeded === false) {
          return {
            error: {
              code: 'UserRepository.updateUserLock',
              message: result.error?.message ?? 'Failed to unlock user',
              trace: [result.error, result.data.errors],
            },
          } as Models.Result<boolean>;
        } else {
          return {
            data: !!result.data,
          } as Models.Result<boolean>;
        }
      });
  };

  isUserLocked = (id: string): Promise<Models.Result<boolean>> => {
    return this._context
      .get<any>({
        segmentPath: this.apiEndpoints.users.isLocked.replace(':id', id),
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'UserRepository.isUserLocked',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<boolean>;
        } else {
          return {
            data: result.data.locked,
          } as Models.Result<boolean>;
        }
      });
  };

  getUserDetailsByUsername = (username: string): Promise<Models.Result<Entities.SecurityUser>> => {
    return this._context
      .get<Entities.SecurityUser>({
        segmentPath: this.apiEndpoints.users.detailsByUsername.replace(':username', username),
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'UserRepository.getUserDetailsByUsername',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.SecurityUser>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.SecurityUser>;
        }
      });
  };
}
