import { IRepositories } from '../../domain';
import { IBaseService } from '.';
import { Result } from './Result';
import { DTO, Models } from '../types';

export abstract class IEmployeeService extends IBaseService<IRepositories.IEmployeeRepository> {
  abstract searchEmployees(
    filter: Models.SearchEmployeeFilterInputs,
  ): Promise<Result<DTO.ISearchableDTO<Array<DTO.IEmployeeDTO>> | undefined>>;

  abstract addEmployee(data: Partial<DTO.IEmployeeDTO>): Promise<Result<DTO.IEmployeeDTO | undefined>>;

  abstract updateEmployee(data: Partial<DTO.IEmployeeDTO>): Promise<Result<DTO.IEmployeeDTO | undefined>>;

  abstract deleteEmployee(id: string): Promise<Result<boolean>>;

  abstract getEmployeeDetails(id: string): Promise<Result<DTO.IEmployeeDTO>>;
}
