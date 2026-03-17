import { IRepositories } from '../../domain';
import { IBaseService } from '.';
import { Result } from './Result';

export abstract class IIntegrationService extends IBaseService<IRepositories.IIntegrationRepository> {
  abstract sync(endpoint: string): Promise<Result<any>>;
}
