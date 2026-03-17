import { IRepositories } from '../../domain';
import { IBaseService } from '.';
import { Result } from './Result';
import { DTO, Models } from '../types';

export abstract class ISettingService extends IBaseService<IRepositories.ISettingRepository> {
  abstract searchSettings(): Promise<Result<Array<DTO.ISettingsDTO> | undefined>>;

  abstract getSetting(name: string): Promise<Result<DTO.ISettingsDTO | undefined>>;

  abstract getLanguages(): Promise<Result<DTO.ISettingsDTO | undefined>>;

  abstract getTaxes(): Promise<Result<DTO.ISettingsDTO | undefined>>;

  abstract getUserGroups(): Promise<Result<DTO.ISettingsDTO | undefined>>;

  abstract getOrderStatuses(): Promise<Result<DTO.ISettingsDTO | undefined>>;

  abstract getContactStatuses(): Promise<Result<DTO.ISettingsDTO | undefined>>;

  abstract getCountries(): Promise<Result<Array<DTO.ICountriesDTO> | undefined>>;

  abstract getAccountStatuses(): Promise<Result<DTO.ISettingsDTO | undefined>>;

  abstract getAccountTypes(): Promise<Result<DTO.ISettingsDTO | undefined>>;

  abstract getReviewTypes(): Promise<Result<DTO.ISettingsDTO | undefined>>;

  abstract getWeightUnits(): Promise<Result<DTO.ISettingsDTO | undefined>>;

  abstract getMeasureUnits(): Promise<Result<DTO.ISettingsDTO | undefined>>;

  abstract getProductAssociationTypes(): Promise<Result<DTO.ISettingsDTO | undefined>>;

  abstract getImageCategories(): Promise<Result<DTO.ISettingsDTO | undefined>>;
}
