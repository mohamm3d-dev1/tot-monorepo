import { IRepositories, Models, Entities, Common } from '../../domain';
export class RoleRepository extends IRepositories.IEntityBaseRepository implements IRepositories.IRoleRepository {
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

  searchRoles = (
    filter: Models.SearchRoleFilterInputs,
  ): Promise<Models.Result<Entities.SearchableEntity<Array<Entities.Role>> | undefined>> => {
    return this._context
      .post<Array<Entities.SearchableEntity<Array<Entities.Role>>> | undefined>({
        segmentPath: this.apiEndpoints.roles.list,
        data: filter,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'RoleRepository.searchRoles',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.SearchableEntity<Array<Entities.Role>> | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.SearchableEntity<Array<Entities.Role>> | undefined>;
        }
      });
  };

  addRole = (data: Partial<Entities.Role>): Promise<Models.Result<boolean>> => {
    return this._context
      .put<any>({
        segmentPath: this.apiEndpoints.roles.create,
        data: data,
      })
      .then(result => {
        if (result.error || result.data.succeeded === false) {
          return {
            error: {
              code: 'RoleRepository.addRole',
              message: result.error?.message ?? 'Failed to add role',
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

  updateRole = (data: Partial<Entities.Role>): Promise<Models.Result<boolean>> => {
    return this._context
      .put<any>({
        segmentPath: this.apiEndpoints.roles.update,
        data: data,
      })
      .then(result => {
        if (result.error || result.data.succeeded === false) {
          return {
            error: {
              code: 'RoleRepository.updateRole',
              message: result.error?.message ?? 'Failed to update role',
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

  deleteRole = (id: string): Promise<Models.Result<boolean>> => {
    return this._context
      .delete<boolean>({
        segmentPath: `${this.apiEndpoints.roles.delete}${Common.generateQueryString({ ids: id })}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'RoleRepository.deleteRole',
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

  searchPermissions = (): Promise<Models.Result<Array<Entities.Permission> | undefined>> => {
    return this._context
      .get<Array<Entities.Permission> | undefined>({
        segmentPath: this.apiEndpoints.permissions.list,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'RoleRepository.searchPermissions',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Array<Entities.Permission> | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Array<Entities.Permission> | undefined>;
        }
      });
  };

  getRoleDetails = (roleName: string): Promise<Models.Result<Entities.Role | undefined>> => {
    return this._context
      .get<Entities.Role | undefined>({
        segmentPath: this.apiEndpoints.roles.details.replace(':roleName', roleName),
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'RoleRepository.getRoleDetails',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Role | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.Role | undefined>;
        }
      });
  };
}
