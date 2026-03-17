import { Employee, SearchableEntity } from '../entities';
import { Result, SearchEmployeeFilterInputs } from '../models';
import { IEntityBaseRepository } from './EntityBaseRepository';

export interface IEmployeeRepository extends IEntityBaseRepository {
  searchEmployees: (
    filter: SearchEmployeeFilterInputs,
  ) => Promise<Result<SearchableEntity<Array<Employee>> | undefined>>;

  addEmployee: (data: Partial<Employee>) => Promise<Result<Employee | undefined>>;

  updateEmployee: (data: Partial<Employee>) => Promise<Result<Employee | undefined>>;

  deleteEmployee: (id: string) => Promise<Result<boolean>>;

  getEmployeeDetails: (id: string) => Promise<Result<Employee>>;
}
