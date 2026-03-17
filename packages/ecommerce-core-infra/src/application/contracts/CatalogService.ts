import { IRepositories } from '../../domain';
import { IBaseService } from '.';
import { Result } from './Result';
import { DTO, Models } from '../types';
import { AddVideoInputs } from '../models';

export abstract class ICatalogService extends IBaseService<IRepositories.ICatalogRepository> {
  abstract searchCatalogs(
    filter: Models.SearchCatalogFilterInputs,
  ): Promise<Result<DTO.ISearchableDTO<Array<DTO.ICatalogDTO>> | undefined>>;

  abstract addCatalog(data: Partial<DTO.ICatalogDTO>): Promise<Result<DTO.ICatalogDTO | undefined>>;

  abstract getCatalog(id: string): Promise<Result<DTO.ICatalogDTO | undefined>>;

  abstract updateCatalog(data: Partial<DTO.ICatalogDTO>): Promise<Result<DTO.ICatalogDTO | undefined>>;

  abstract addCatalogListEntryLinks(data: Partial<DTO.ListEntryLink>): Promise<Result<boolean>>;

  abstract deleteCatalogListEntryLinks(data: Array<Partial<DTO.ListEntryLink>>): Promise<Result<boolean>>;

  abstract deleteCatalog(id: string): Promise<Result<boolean>>;

  abstract createVideo(data: Partial<AddVideoInputs>): Promise<Result<DTO.IVideoDTO | undefined>>;

  abstract addVideo(data: Array<Partial<DTO.IVideoDTO>>): Promise<Result<DTO.IVideoDTO | undefined>>;

  abstract searchVideos(
    filter: Models.SearchVideoFilterInputs,
  ): Promise<Result<DTO.ISearchableDTO<Array<DTO.IVideoDTO>> | undefined>>;

  abstract deleteVideo(id: string): Promise<Result<boolean>>;

  abstract createCatalogProperty(id: string): Promise<Result<DTO.ICatalogDynamicPropertyDTO>>;
}
