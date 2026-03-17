import { SecurityUser, SearchableEntity } from '../entities';
import { ResetUserPasswordInputs, Result, SearchUserFilterInputs } from '../models';
import { IEntityBaseRepository } from './EntityBaseRepository';

export interface IUserRepository extends IEntityBaseRepository {
  searchUsers: (filter: SearchUserFilterInputs) => Promise<Result<SearchableEntity<Array<SecurityUser>> | undefined>>;

  getUserDetailsById: (id: string) => Promise<Result<SecurityUser>>;

  getUserDetailsByUsername: (username: string) => Promise<Result<SecurityUser>>;

  addUser: (data: Partial<SecurityUser>) => Promise<Result<boolean>>;

  updateUser: (data: Partial<SecurityUser>) => Promise<Result<boolean>>;

  deleteUser: (name: string) => Promise<Result<boolean>>;

  resetUserPassword: (data: ResetUserPasswordInputs, userName: string) => Promise<Result<boolean>>;

  updateUserLock: (id: string, locked: 'lock' | 'unlock') => Promise<Result<boolean>>;

  isUserLocked: (id: string) => Promise<Result<boolean>>;
}
