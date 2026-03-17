import _ from 'lodash';

import { Entities } from '../../domain';

import { ICatalogService } from '../contracts';
import { Utils } from '../common';
import { Contracts, DTO } from '../types';
import { AddVideoInputs, SearchCatalogFilterInputs, SearchVideoFilterInputs } from '../models';

export class CatalogServices extends ICatalogService {
  protected setContext() {
    this._context = new this._repos.CatalogRepository(
      this._client,
      this._configurations.selectedStoreId,
      this._configurations.selectedCatalogId,
      Utils.convertEnumToStr(this._configurations.defaultCultureName),
      Utils.convertEnumToStr(this._configurations.defaultCurrency),
      this._configurations.user?.id,
    );
  }

  searchCatalogs(
    filter: SearchCatalogFilterInputs,
  ): Promise<Contracts.Result<DTO.ISearchableDTO<Array<DTO.ICatalogDTO>> | undefined>> {
    return this._context.searchCatalogs(filter).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'CatalogServices.searchCatalogs',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.ICatalogDTO>> | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.ICatalogDTO>> | undefined>;
      }
    });
  }

  addCatalog(data: Partial<DTO.ICatalogDTO>): Promise<Contracts.Result<DTO.ICatalogDTO | undefined>> {
    return this._context.addCatalog(data as Partial<Entities.Catalog>).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'CatalogServices.addCatalog',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ICatalogDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ICatalogDTO | undefined>;
      }
    });
  }

  getCatalog(id: string): Promise<Contracts.Result<DTO.ICatalogDTO | undefined>> {
    return this._context.getCatalog(id).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'CatalogServices.getCatalog',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ICatalogDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ICatalogDTO | undefined>;
      }
    });
  }

  addCatalogListEntryLinks(data: Partial<DTO.ListEntryLink>): Promise<Contracts.Result<boolean>> {
    return this._context.addCatalogListEntryLinks(data).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'CatalogServices.addCatalogListEntryLinks',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }

  deleteCatalogListEntryLinks(data: Array<Partial<DTO.ListEntryLink>>): Promise<Contracts.Result<boolean>> {
    return this._context.deleteCatalogListEntryLinks(data).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'CatalogServices.deleteCatalogListEntryLinks',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }

  updateCatalog(data: Partial<DTO.ICatalogDTO>): Promise<Contracts.Result<DTO.ICatalogDTO | undefined>> {
    return this._context.updateCatalog(data as Partial<Entities.Catalog>).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'CatalogServices.updateCatalog',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ICatalogDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ICatalogDTO | undefined>;
      }
    });
  }

  deleteCatalog(id: string): Promise<Contracts.Result<boolean>> {
    return this._context.deleteCatalog(id).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'CatalogServices.deleteCatalog',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }

  addVideo(data: Array<Partial<DTO.IVideoDTO>>): Promise<Contracts.Result<DTO.IVideoDTO | undefined>> {
    return this._context.addVideo(data as Array<Partial<DTO.IVideoDTO>>).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'CatalogServices.addVideo',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IVideoDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IVideoDTO | undefined>;
      }
    });
  }

  createVideo(data: Partial<AddVideoInputs>): Promise<Contracts.Result<DTO.IVideoDTO | undefined>> {
    return this._context.createVideo(data).then(async result => {
      if (result.error) {
        return {
          error: {
            code: 'CatalogServices.createVideo',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IVideoDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IVideoDTO | undefined>;
      }
    });
  }
  searchVideos(
    filter: SearchVideoFilterInputs,
  ): Promise<Contracts.Result<DTO.ISearchableDTO<Array<DTO.IVideoDTO>> | undefined>> {
    return this._context.searchVideos(filter).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'CatalogServices.searchVideos',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IVideoDTO>> | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IVideoDTO>> | undefined>;
      }
    });
  }
  deleteVideo(id: string): Promise<Contracts.Result<boolean>> {
    return this._context.deleteVideo(id).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'CatalogServices.deleteVideo',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }

  createCatalogProperty(id: string): Promise<Contracts.Result<DTO.ICatalogDynamicPropertyDTO>> {
    return this._context.createCatalogProperty(id).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'CatalogServices.createCatalogProperty',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ICatalogDynamicPropertyDTO>;
      } else {
        return { data: result.data } as unknown as Contracts.Result<DTO.ICatalogDynamicPropertyDTO>;
      }
    });
  }
}
