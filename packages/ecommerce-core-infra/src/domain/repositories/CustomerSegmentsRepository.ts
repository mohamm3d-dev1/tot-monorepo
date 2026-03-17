import { Customer, SearchableEntity } from '../entities';
import { CustomerSegments } from '../entities/CustomerSegment';
import { Result } from '../models';
import { SearchCustomerSegmentsFilterInputs } from '../models/SearchCustomerSegmentsFilterInputs';
import { IEntityBaseRepository } from './EntityBaseRepository';

export interface ICustomerSegmentsRepository extends IEntityBaseRepository {
  searchCustomerSegments: (
    filter: SearchCustomerSegmentsFilterInputs,
  ) => Promise<Result<SearchableEntity<Array<CustomerSegments>> | undefined>>;

  addCustomerSegment: (data: Partial<CustomerSegments>) => Promise<Result<CustomerSegments | undefined>>;

  updateCustomerSegment: (data: Partial<CustomerSegments>) => Promise<Result<CustomerSegments | undefined>>;

  deleteCustomerSegment: (id: string) => Promise<Result<boolean>>;
}
