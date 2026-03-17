import { Notification, SearchableEntity } from '../entities';
import { Result, SearchNotificationsFilterInputs } from '../models';
import { IEntityBaseRepository } from './EntityBaseRepository';

export interface INotificationsRepository extends IEntityBaseRepository {
  searchNotifications: (
    filter: SearchNotificationsFilterInputs,
  ) => Promise<Result<SearchableEntity<Array<Notification>>>>;
}
