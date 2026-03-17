import { IRepositories, Models, Entities } from '../../domain';
export class SettingRepository extends IRepositories.IEntityBaseRepository implements IRepositories.ISettingRepository {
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

  searchSettings = (): Promise<Models.Result<Array<Entities.Settings> | undefined>> => {
    return this._context
      .get<Entities.Settings | undefined>({
        segmentPath: this.apiEndpoints.setting.list,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'SettingRepository.searchSettings',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Array<Entities.Settings> | undefined>;
        } else {
          return { data: result.data } as Models.Result<Array<Entities.Settings> | undefined>;
        }
      });
  };

  getSetting = (name: string): Promise<Models.Result<Entities.Settings | undefined>> => {
    return this._context
      .get<Entities.Settings | undefined>({
        segmentPath: `${this.apiEndpoints.setting.details}${name}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'SettingRepository.getSetting',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Settings | undefined>;
        } else {
          return { data: result.data } as Models.Result<Entities.Settings | undefined>;
        }
      });
  };

  getCountries = (): Promise<Models.Result<Array<Entities.Countries> | undefined>> => {
    return this._context
      .get<Entities.Countries | undefined>({
        segmentPath: this.apiEndpoints.countries.list,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'SettingRepository.getCountries',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Array<Entities.Countries> | undefined>;
        } else {
          return { data: result.data } as Models.Result<Array<Entities.Countries> | undefined>;
        }
      });
  };
}
