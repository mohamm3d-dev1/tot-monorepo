import { Result, ConnectToken } from '../models';
import { IEntityBaseRepository } from './EntityBaseRepository';

export interface IAccountRepository extends IEntityBaseRepository {
  getToken: (
    username: string,
    password: string,
    grantType?: 'password',
    scope?: Array<'offline_access' | 'openid' | 'profile' | 'roles' | 'email'>,
  ) => Promise<Result<ConnectToken>>;
}
