import { Permission, Role, SearchableEntity } from '../entities';
import { Result, SearchRoleFilterInputs } from '../models';
import { IEntityBaseRepository } from './EntityBaseRepository';

export interface IRoleRepository extends IEntityBaseRepository {
  searchRoles: (filter: SearchRoleFilterInputs) => Promise<Result<SearchableEntity<Array<Role>> | undefined>>;

  addRole: (data: Partial<Role>) => Promise<Result<boolean>>;

  updateRole: (data: Partial<Role>) => Promise<Result<boolean>>;

  deleteRole: (id: string) => Promise<Result<boolean>>;

  searchPermissions: () => Promise<Result<Array<Permission> | undefined>>;

  getRoleDetails: (roleName: string) => Promise<Result<Role | undefined>>;
}
