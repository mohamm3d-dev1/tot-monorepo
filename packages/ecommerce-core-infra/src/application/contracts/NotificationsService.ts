import { IRepositories } from '../../domain';
import { IBaseService } from '.';
import { Result } from './Result';
import { DTO, Models } from '../types';

export abstract class INotificationsService extends IBaseService<IRepositories.INotificationsRepository> {
  abstract searchNotifications(
    filter: Models.SearchNotificationsFilterInputs,
  ): Promise<Result<DTO.ISearchableDTO<Array<DTO.INotificationDTO>>>>;
}
