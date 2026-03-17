import { Result } from '../models';
import { IEntityBaseRepository } from './EntityBaseRepository';

export interface IIntegrationRepository extends IEntityBaseRepository {
  sync: (endpoint: string) => Promise<Result<any>>;
}
