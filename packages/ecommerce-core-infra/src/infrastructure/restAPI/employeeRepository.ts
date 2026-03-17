import { IRepositories, Models, Entities, Common } from '../../domain';
export class EmployeeRepository
  extends IRepositories.IEntityBaseRepository
  implements IRepositories.IEmployeeRepository
{
  constructor(
    context: IRepositories.IClient,
    storeId?: string,
    catalogId?: string,
    cultureName?: string,
    currencyCode?: string,
    userId?: string,
  ) {
    super(context, storeId, catalogId, cultureName, currencyCode, userId);
  }

  searchEmployees = (
    filter: Models.SearchEmployeeFilterInputs,
  ): Promise<Models.Result<Entities.SearchableEntity<Array<Entities.Employee>> | undefined>> => {
    return this._context
      .post<Array<Entities.SearchableEntity<Array<Entities.Employee>>> | undefined>({
        segmentPath: this.apiEndpoints.employees.list,
        data: filter,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'EmployeeRepository.searchEmployees',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.SearchableEntity<Array<Entities.Employee>> | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.SearchableEntity<Array<Entities.Employee>> | undefined>;
        }
      });
  };

  addEmployee = (data: Partial<Entities.Employee>): Promise<Models.Result<Entities.Employee | undefined>> => {
    return this._context
      .post<Entities.Employee | undefined>({
        segmentPath: this.apiEndpoints.employees.create,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'EmployeeRepository.addEmployee',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Employee | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.Employee | undefined>;
        }
      });
  };

  updateEmployee = (data: Partial<Entities.Employee>): Promise<Models.Result<Entities.Employee | undefined>> => {
    return this._context
      .put<Entities.Employee | undefined>({
        segmentPath: this.apiEndpoints.employees.update,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'EmployeeRepository.updateEmployee',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Employee | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.Employee | undefined>;
        }
      });
  };

  deleteEmployee = (id: string): Promise<Models.Result<boolean>> => {
    return this._context
      .delete<boolean>({
        segmentPath: `${this.apiEndpoints.employees.delete}${Common.generateQueryString({ ids: id })}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'EmployeeRepository.deleteEmployee',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<boolean>;
        } else {
          return {
            data: !!result.data,
          } as Models.Result<boolean>;
        }
      });
  };

  getEmployeeDetails = (id: string): Promise<Models.Result<Entities.Employee>> => {
    return this._context
      .get<Entities.Employee>({
        segmentPath: this.apiEndpoints.employees.details.replace(':id', id),
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'EmployeeRepository.getEmployeeDetails',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Employee>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.Employee>;
        }
      });
  };
}
