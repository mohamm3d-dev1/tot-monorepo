import { Countries, Settings } from '../entities';
import { Result } from '../models';
import { IEntityBaseRepository } from './EntityBaseRepository';

export interface ISettingRepository extends IEntityBaseRepository {
  searchSettings: () => Promise<Result<Array<Settings> | undefined>>;

  getSetting: (name: string) => Promise<Result<Settings | undefined>>;

  getCountries: () => Promise<Result<Array<Countries> | undefined>>;
}
