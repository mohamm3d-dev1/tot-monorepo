import { Entities, IRepositories, Models } from '../../domain';
export class NotificationsRepository
  extends IRepositories.IEntityBaseRepository
  implements IRepositories.INotificationsRepository
{
  constructor(
    context: IRepositories.IClient,
    storeId?: string,
    catalogId?: string,
    cultureName?: string,
    currencyCode?: string,
    userId?: string,
  ) {
    super(context, storeId, catalogId, cultureName, currencyCode, userId);
  }

  searchNotifications = (
    filter: Models.SearchNotificationsFilterInputs,
  ): Promise<Models.Result<Entities.SearchableEntity<Array<Entities.Notification>>>> => {
    return this._context
      .post<Entities.SearchableEntity<Array<Entities.Notification>>>({
        segmentPath: this.apiEndpoints.notification.list,
        data: filter,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'NotificationsRepository.searchNotifications',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.SearchableEntity<Array<Entities.Notification>>>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.SearchableEntity<Array<Entities.Notification>>>;
        }
      });
  };
}
