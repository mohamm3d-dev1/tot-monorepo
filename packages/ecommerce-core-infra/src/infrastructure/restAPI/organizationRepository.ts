import { IRepositories, Models, Entities, Common } from '../../domain';
export class OrganizationRepository
  extends IRepositories.IEntityBaseRepository
  implements IRepositories.IOrganizationRepository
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

  searchOrganizations = (
    filter: Models.SearchOrganizationFilterInputs,
  ): Promise<Models.Result<Entities.SearchableEntity<Array<Entities.Organization>> | undefined>> => {
    return this._context
      .post<Array<Entities.SearchableEntity<Array<Entities.Organization>>> | undefined>({
        segmentPath: this.apiEndpoints.organizations.list,
        data: filter,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'OrganizationRepository.searchOrganizations',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.SearchableEntity<Array<Entities.Organization>> | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.SearchableEntity<Array<Entities.Organization>> | undefined>;
        }
      });
  };

  addOrganization = (data: Partial<Entities.Organization>): Promise<Models.Result<Entities.Organization>> => {
    return this._context
      .post<Entities.Organization>({
        segmentPath: this.apiEndpoints.organizations.create,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'OrganizationRepository.addOrganization',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Organization>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.Organization>;
        }
      });
  };

  updateOrganization = (data: Partial<Entities.Organization>): Promise<Models.Result<Entities.Organization>> => {
    return this._context
      .post<Entities.Organization>({
        segmentPath: this.apiEndpoints.organizations.update,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'OrganizationRepository.updateOrganization',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Organization>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.Organization>;
        }
      });
  };

  deleteOrganization = (id: string): Promise<Models.Result<boolean>> => {
    return this._context
      .post<any>({
        segmentPath: `${this.apiEndpoints.organizations.delete}${Common.generateQueryString({ ids: id })}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'OrganizationRepository.deleteOrganization',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<boolean>;
        } else {
          return {
            data: result.data,
          } as Models.Result<boolean>;
        }
      });
  };

  getOrganizationDetails = (id: string): Promise<Models.Result<Entities.Organization>> => {
    return this._context
      .get<Entities.Organization>({
        segmentPath: this.apiEndpoints.organizations.details.replace(':id', id),
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'OrganizationRepository.getOrganizationDetails',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Organization>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.Organization>;
        }
      });
  };
}
