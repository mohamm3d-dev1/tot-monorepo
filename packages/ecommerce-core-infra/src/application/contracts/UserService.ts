import { IRepositories } from '../../domain';
import { IBaseService } from '.';
import { Result } from './Result';
import { DTO, Models } from '../types';
import { ResetUserPasswordInputs } from '../models';

export abstract class IUserService extends IBaseService<IRepositories.IUserRepository> {
  abstract searchUsers(
    filter: Models.SearchUserFilterInputs,
  ): Promise<Result<DTO.ISearchableDTO<Array<DTO.ISecurityUserDTO>> | undefined>>;

  abstract getUserDetailsById(id: string): Promise<Result<DTO.ISecurityUserDTO>>;

  abstract getUserDetailsByUsername(username: string): Promise<Result<DTO.ISecurityUserDTO>>;

  abstract addUser(data: Partial<DTO.ISecurityUserDTO>): Promise<Result<boolean>>;

  abstract updateUser(data: Partial<DTO.ISecurityUserDTO>): Promise<Result<boolean>>;

  abstract deleteUser(name: string): Promise<Result<boolean>>;

  abstract updateUserLock(id: string, lock: 'lock' | 'unlock'): Promise<Result<boolean>>;

  abstract isUserLocked(id: string): Promise<Result<boolean>>;

  abstract resetUserPassword(data: ResetUserPasswordInputs, userName: string): Promise<Result<boolean>>;
}
