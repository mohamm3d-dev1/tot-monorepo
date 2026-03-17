import { IRepositories } from '../../domain';
import { IBaseService } from '.';
import { Result } from './Result';
import { DTO, Models } from '../types';

export abstract class IAccountService extends IBaseService<IRepositories.IAccountRepository> {
  abstract login(username: string, password: string): Promise<Result<DTO.IConnectTokenDTO>>;
}
