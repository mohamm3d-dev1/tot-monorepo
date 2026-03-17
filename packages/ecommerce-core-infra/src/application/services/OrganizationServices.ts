import _ from 'lodash';

import { Entities } from '../../domain';

import { IOrganizationService } from '../contracts';
import { Utils } from '../common';
import { Contracts, DTO } from '../types';
import { SearchOrganizationFilterInputs } from '../models';

export class OrganizationServices extends IOrganizationService {
  protected setContext() {
    this._context = new this._repos.OrganizationRepository(
      this._client,
      this._configurations.selectedStoreId,
      this._configurations.selectedCatalogId,
      Utils.convertEnumToStr(this._configurations.defaultCultureName),
      Utils.convertEnumToStr(this._configurations.defaultCurrency),
      this._configurations.user?.id,
    );
  }
  searchOrganizations(
    filter: SearchOrganizationFilterInputs,
  ): Promise<Contracts.Result<DTO.ISearchableDTO<Array<DTO.IOrganizationDTO>> | undefined>> {
    return this._context.searchOrganizations(filter).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'OrganizationServices.searchOrganizations',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IOrganizationDTO>> | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IOrganizationDTO>> | undefined>;
      }
    });
  }

  getOrganizationDetails(id: string): Promise<Contracts.Result<DTO.IOrganizationDTO>> {
    return this._context.getOrganizationDetails(id).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'OrganizationServices.getOrganizationDetails',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IOrganizationDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IOrganizationDTO>;
      }
    });
  }

  addOrganization(data: Partial<DTO.IOrganizationDTO>): Promise<Contracts.Result<DTO.IOrganizationDTO>> {
    return this._context.addOrganization(data as Partial<Entities.Organization>).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'OrganizationServices.addOrganization',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IOrganizationDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IOrganizationDTO>;
      }
    });
  }

  updateOrganization(data: Partial<DTO.IOrganizationDTO>): Promise<Contracts.Result<DTO.IOrganizationDTO>> {
    return this._context.updateOrganization(data as Partial<Entities.Organization>).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'OrganizationServices.updateOrganization',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IOrganizationDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IOrganizationDTO>;
      }
    });
  }

  deleteOrganization(id: string): Promise<Contracts.Result<boolean>> {
    return this._context.deleteOrganization(id).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'OrganizationServices.deleteOrganization',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }
}
