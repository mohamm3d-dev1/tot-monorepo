import { INotificationsService } from '../contracts';
import { Utils } from '../common';
import { Contracts, DTO, Models } from '../types';

export class NotificationsServices extends INotificationsService {
  protected setContext() {
    this._context = new this._repos.NotificationsRepository(
      this._client,
      this._configurations.selectedStoreId,
      this._configurations.selectedCatalogId,
      Utils.convertEnumToStr(this._configurations.defaultCultureName),
      Utils.convertEnumToStr(this._configurations.defaultCurrency),
      this._configurations.user?.id,
    );
  }

  searchNotifications(
    filter: Models.SearchNotificationsFilterInputs,
  ): Promise<Contracts.Result<DTO.ISearchableDTO<Array<DTO.INotificationDTO>>>> {
    return this._context.searchNotifications(filter).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'NotificationsServices.searchNotifications',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.INotificationDTO>>>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.INotificationDTO>>>;
      }
    });
  }
}
