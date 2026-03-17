import _ from 'lodash';

import { Models } from '../../domain';

import { IMarketingService } from '../contracts';
import { Utils } from '../common';
import { Contracts, DTO } from '../types';

export class MarketingServices extends IMarketingService {
  protected setContext() {
    this._context = new this._repos.CustomerSegmentsRepository(
      this._client,
      this._configurations.selectedStoreId,
      this._configurations.selectedCatalogId,
      Utils.convertEnumToStr(this._configurations.defaultCultureName),
      Utils.convertEnumToStr(this._configurations.defaultCurrency),
      this._configurations.user?.id,
    );
  }
  searchCustomerSegment(
    filter: Models.SearchCustomerSegmentsFilterInputs,
  ): Promise<Contracts.Result<DTO.ISearchableDTO<Array<DTO.ICustomerSegmentDTO>> | undefined>> {
    return this._context.searchCustomerSegments(filter).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'MarketingServices.searchCustomerSegment',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.ICustomerSegmentDTO>> | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<
          DTO.ISearchableDTO<Array<DTO.ICustomerSegmentDTO>> | undefined
        >;
      }
    });
  }

  addCustomerSegment(
    data: Partial<DTO.ICustomerSegmentDTO>,
  ): Promise<Contracts.Result<DTO.ICustomerSegmentDTO | undefined>> {
    return this._context.addCustomerSegment(data).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'MarketingServices.addCustomerSegment',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ICustomerSegmentDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ICustomerSegmentDTO | undefined>;
      }
    });
  }

  updateCustomerSegment(
    data: Partial<DTO.ICustomerSegmentDTO>,
  ): Promise<Contracts.Result<DTO.ICustomerSegmentDTO | undefined>> {
    return this._context.updateCustomerSegment(data).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'MarketingServices.updateCustomerSegment',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ICustomerSegmentDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ICustomerSegmentDTO | undefined>;
      }
    });
  }

  deleteCustomerSegment(id: string): Promise<Contracts.Result<boolean>> {
    return this._context.deleteCustomerSegment(id).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'MarketingServices.deleteCustomerSegment',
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
