import { IRepositories } from '../../domain';
import { IBaseService } from '.';
import { Result } from './Result';
import { DTO, Models } from '../types';

export abstract class IRoleService extends IBaseService<IRepositories.IRoleRepository> {
  abstract searchRoles(
    filter: Models.SearchRoleFilterInputs,
  ): Promise<Result<DTO.ISearchableDTO<Array<DTO.IRoleDTO>> | undefined>>;

  abstract addRole(data: Partial<DTO.IRoleDTO>): Promise<Result<boolean>>;

  abstract updateRole(data: Partial<DTO.IRoleDTO>): Promise<Result<boolean>>;

  abstract deleteRole(id: string): Promise<Result<boolean>>;

  abstract searchPermissions(): Promise<Result<Array<DTO.IPermissionDTO> | undefined>>;

  abstract getRoleDetails(roleName: string): Promise<Result<DTO.IRoleDTO | undefined>>;
}
