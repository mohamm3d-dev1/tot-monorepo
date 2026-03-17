import { IRepositories } from '../../g-domain';
import { IStoreDTO } from '../DTO';
import { IBaseService } from './BaseService';
import { Result } from './Result';

export abstract class IStoreService extends IBaseService<IRepositories.IStoreRepository> {
  abstract getStoreInfo(): Promise<Result<IStoreDTO>>;
}
