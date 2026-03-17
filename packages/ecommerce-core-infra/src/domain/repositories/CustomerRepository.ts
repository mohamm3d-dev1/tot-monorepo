import { Customer, SearchableEntity } from '../entities';
import { Result, SearchCustomerFilterInputs } from '../models';
import { IEntityBaseRepository } from './EntityBaseRepository';

export interface ICustomerRepository extends IEntityBaseRepository {
  searchCustomers: (
    filter: SearchCustomerFilterInputs,
  ) => Promise<Result<SearchableEntity<Array<Customer>> | undefined>>;

  addCustomer: (data: Partial<Customer>) => Promise<Result<Customer | undefined>>;

  updateCustomer: (data: Partial<Customer>) => Promise<Result<Customer | undefined>>;

  deleteCustomer: (id: string) => Promise<Result<boolean>>;

  getCustomerDetails: (id: string) => Promise<Result<Customer>>;
}
