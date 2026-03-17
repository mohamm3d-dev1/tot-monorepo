import { IRepositories } from '../../domain';
import { IBaseService } from '.';
import { Result } from './Result';
import { DTO, Models } from '../types';

export abstract class IMarketingService extends IBaseService<IRepositories.ICustomerSegmentsRepository> {
  abstract searchCustomerSegment(
    filter: Models.SearchCustomerSegmentsFilterInputs,
  ): Promise<Result<DTO.ISearchableDTO<Array<DTO.ICustomerSegmentDTO>> | undefined>>;

  abstract addCustomerSegment(
    data: Partial<DTO.ICustomerSegmentDTO>,
  ): Promise<Result<DTO.ICustomerSegmentDTO | undefined>>;

  abstract updateCustomerSegment(
    data: Partial<DTO.ICustomerSegmentDTO>,
  ): Promise<Result<DTO.ICustomerSegmentDTO | undefined>>;

  abstract deleteCustomerSegment(id: string): Promise<Result<boolean>>;
}
