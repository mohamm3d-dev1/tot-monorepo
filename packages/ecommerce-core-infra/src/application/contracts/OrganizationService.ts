import { IRepositories } from '../../domain';
import { IBaseService } from '.';
import { Result } from './Result';
import { DTO, Models } from '../types';

export abstract class IOrganizationService extends IBaseService<IRepositories.IOrganizationRepository> {
  abstract searchOrganizations(
    filter: Models.SearchOrganizationFilterInputs,
  ): Promise<Result<DTO.ISearchableDTO<Array<DTO.IOrganizationDTO>> | undefined>>;

  abstract getOrganizationDetails(id: string): Promise<Result<DTO.IOrganizationDTO>>;

  abstract addOrganization(data: Partial<DTO.IOrganizationDTO>): Promise<Result<DTO.IOrganizationDTO>>;

  abstract updateOrganization(data: Partial<DTO.IOrganizationDTO>): Promise<Result<DTO.IOrganizationDTO>>;

  abstract deleteOrganization(id: string): Promise<Result<boolean>>;
}
