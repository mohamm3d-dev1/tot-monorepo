import { IRepositories } from '../../domain';
import { IBaseService } from '.';
import { Result } from './Result';
import { DTO, Models } from '../types';

export abstract class ICustomerService extends IBaseService<IRepositories.ICustomerRepository> {
  abstract searchCustomers(
    filter: Models.SearchCustomerFilterInputs,
  ): Promise<Result<DTO.ISearchableDTO<Array<DTO.ICustomerDTO>> | undefined>>;

  abstract addCustomer(data: Partial<DTO.ICustomerDTO>): Promise<Result<DTO.ICustomerDTO | undefined>>;

  abstract updateCustomer(data: Partial<DTO.ICustomerDTO>): Promise<Result<DTO.ICustomerDTO | undefined>>;

  abstract deleteCustomer(id: string): Promise<Result<boolean>>;

  abstract getCustomerDetails(id: string): Promise<Result<DTO.ICustomerDTO>>;
}
