import { Organization, SearchableEntity } from '../entities';
import { Result, SearchOrganizationFilterInputs } from '../models';
import { IEntityBaseRepository } from './EntityBaseRepository';

export interface IOrganizationRepository extends IEntityBaseRepository {
  searchOrganizations: (
    filter: SearchOrganizationFilterInputs,
  ) => Promise<Result<SearchableEntity<Array<Organization>> | undefined>>;

  addOrganization: (data: Partial<Organization>) => Promise<Result<Organization>>;

  updateOrganization: (data: Partial<Organization>) => Promise<Result<Organization>>;

  deleteOrganization: (id: string) => Promise<Result<boolean>>;

  getOrganizationDetails: (id: string) => Promise<Result<Organization>>;
}
