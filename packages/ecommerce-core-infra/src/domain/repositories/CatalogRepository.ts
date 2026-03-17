import { Catalog, CatalogDynamicProperty, ListEntryLink, SearchableEntity, Video } from '../entities';
import { AddVideoInputs, Result, SearchCatalogFilterInputs, SearchVideoFilterInputs } from '../models';
import { IEntityBaseRepository } from './EntityBaseRepository';

export interface ICatalogRepository extends IEntityBaseRepository {
  searchCatalogs: (filter: SearchCatalogFilterInputs) => Promise<Result<SearchableEntity<Array<Catalog>> | undefined>>;

  addCatalog: (data: Partial<Catalog>) => Promise<Result<Catalog | undefined>>;

  getCatalog: (id: string) => Promise<Result<Catalog | undefined>>;

  updateCatalog: (data: Partial<Catalog>) => Promise<Result<Catalog | undefined>>;

  addCatalogListEntryLinks: (data: Partial<ListEntryLink>) => Promise<Result<boolean>>;

  deleteCatalogListEntryLinks: (data: Array<Partial<ListEntryLink>>) => Promise<Result<boolean>>;

  deleteCatalog: (id: string) => Promise<Result<boolean>>;

  createVideo: (data: Partial<AddVideoInputs>) => Promise<Result<Video | undefined>>;

  addVideo: (data: Array<Partial<Video>>) => Promise<Result<Video | undefined>>;

  searchVideos(filter: SearchVideoFilterInputs): Promise<Result<SearchableEntity<Array<Video>> | undefined>>;

  deleteVideo: (id: string) => Promise<Result<boolean>>;

  createCatalogProperty: (id: string) => Promise<Result<CatalogDynamicProperty>>;
}
