import _ from 'lodash';

import { Models as DomainModels, Models } from '../../domain';

import { ISettingService } from '../contracts';
import { Utils } from '../common';
import { Contracts, DTO } from '../types';
import {
  SearchDictionaryItemsFilterInputs,
  SearchCatalogDictionaryItemsFilterInputs,
  SearchDynamicPropertiesFilterInputs,
} from '../models';

export class SettingServices extends ISettingService {
  protected setContext() {
    this._context = new this._repos.SettingRepository(
      this._client,
      this._configurations.selectedStoreId,
      this._configurations.selectedCatalogId,
      Utils.convertEnumToStr(this._configurations.defaultCultureName),
      Utils.convertEnumToStr(this._configurations.defaultCurrency),
      this._configurations.user?.id,
    );
  }

  searchSettings(): Promise<Contracts.Result<Array<DTO.ISettingsDTO> | undefined>> {
    return this._context.searchSettings().then(result => {
      if (result.error) {
        return {
          error: {
            code: 'SettingServices.searchSettings',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<Array<DTO.ISettingsDTO> | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<Array<DTO.ISettingsDTO> | undefined>;
      }
    });
  }

  getSetting(name: string): Promise<Contracts.Result<DTO.ISettingsDTO | undefined>> {
    return this._context.getSetting(name).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'SettingServices.getSetting',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISettingsDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISettingsDTO | undefined>;
      }
    });
  }

  getLanguages(): Promise<Contracts.Result<DTO.ISettingsDTO | undefined>> {
    return this._context.getSetting('TotPlatform.Core.General.Languages').then(result => {
      if (result.error) {
        return {
          error: {
            code: 'SettingServices.getLanguages',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISettingsDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISettingsDTO | undefined>;
      }
    });
  }
  getTaxes(): Promise<Contracts.Result<DTO.ISettingsDTO | undefined>> {
    return this._context.getSetting('TotPlatform.Core.General.TaxTypes').then(result => {
      if (result.error) {
        return {
          error: {
            code: 'SettingServices.getTaxes',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISettingsDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISettingsDTO | undefined>;
      }
    });
  }
  getUserGroups(): Promise<Contracts.Result<DTO.ISettingsDTO | undefined>> {
    return this._context.getSetting('Customer.MemberGroups').then(result => {
      if (result.error) {
        return {
          error: {
            code: 'SettingServices.getUserGroups',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISettingsDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISettingsDTO | undefined>;
      }
    });
  }

  getOrderStatuses(): Promise<Contracts.Result<DTO.ISettingsDTO | undefined>> {
    return this._context.getSetting('Order.Status').then(result => {
      if (result.error) {
        return {
          error: {
            code: 'SettingServices.getOrderStatuses',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISettingsDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISettingsDTO | undefined>;
      }
    });
  }
  getContactStatuses(): Promise<Contracts.Result<DTO.ISettingsDTO | undefined>> {
    return this._context.getSetting('Customer.ContactStatuses').then(result => {
      if (result.error) {
        return {
          error: {
            code: 'SettingServices.getContactStatuses',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISettingsDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISettingsDTO | undefined>;
      }
    });
  }

  getCountries(): Promise<Contracts.Result<Array<DTO.ICountriesDTO> | undefined>> {
    return this._context.getCountries().then(result => {
      if (result.error) {
        return {
          error: {
            code: 'SettingServices.getCountries',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<Array<DTO.ICountriesDTO> | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<Array<DTO.ICountriesDTO> | undefined>;
      }
    });
  }

  getAccountStatuses(): Promise<Contracts.Result<DTO.ISettingsDTO | undefined>> {
    return this._context.getSetting('TotPlatform.Other.AccountStatuses').then(result => {
      if (result.error) {
        return {
          error: {
            code: 'SettingServices.getAccountStatuses',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISettingsDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISettingsDTO | undefined>;
      }
    });
  }

  getAccountTypes(): Promise<Contracts.Result<DTO.ISettingsDTO | undefined>> {
    return this._context.getSetting('TotPlatform.Platform.Security.AccountTypes').then(result => {
      if (result.error) {
        return {
          error: {
            code: 'SettingServices.getAccountTypes',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISettingsDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISettingsDTO | undefined>;
      }
    });
  }

  getReviewTypes(): Promise<Contracts.Result<DTO.ISettingsDTO | undefined>> {
    return this._context.getSetting('Catalog.EditorialReviewTypes').then(result => {
      if (result.error) {
        return {
          error: {
            code: 'SettingServices.getReviewTypes',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISettingsDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISettingsDTO | undefined>;
      }
    });
  }

  getWeightUnits(): Promise<Contracts.Result<DTO.ISettingsDTO | undefined>> {
    return this._context.getSetting('TotPlatform.Core.General.WeightUnits').then(result => {
      if (result.error) {
        return {
          error: {
            code: 'SettingServices.getWeightUnits',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISettingsDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISettingsDTO | undefined>;
      }
    });
  }

  getMeasureUnits(): Promise<Contracts.Result<DTO.ISettingsDTO | undefined>> {
    return this._context.getSetting('TotPlatform.Core.General.MeasureUnits').then(result => {
      if (result.error) {
        return {
          error: {
            code: 'SettingServices.getMeasureUnits',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISettingsDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISettingsDTO | undefined>;
      }
    });
  }

  getProductAssociationTypes(): Promise<Contracts.Result<DTO.ISettingsDTO | undefined>> {
    return this._context.getSetting('Catalog.AssociationGroups').then(result => {
      if (result.error) {
        return {
          error: {
            code: 'SettingServices.getProductAssociationTypes',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISettingsDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISettingsDTO | undefined>;
      }
    });
  }

  getImageCategories(): Promise<Contracts.Result<DTO.ISettingsDTO | undefined>> {
    return this._context.getSetting('Catalog.ImageCategories').then(result => {
      if (result.error) {
        return {
          error: {
            code: 'SettingServices.getImageCategories',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISettingsDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISettingsDTO | undefined>;
      }
    });
  }
}
