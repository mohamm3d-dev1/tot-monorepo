import _ from 'lodash';

import { Entities } from '../../domain';

import { ICategoryService } from '../contracts';
import { Utils } from '../common';
import { Contracts, DTO } from '../types';
import { SearchCategoryFilterInputs } from '../models';

export class CategoryServices extends ICategoryService {
  protected setContext() {
    this._context = new this._repos.CategoryRepository(
      this._client,
      this._configurations.selectedStoreId,
      this._configurations.selectedCatalogId,
      Utils.convertEnumToStr(this._configurations.defaultCultureName),
      Utils.convertEnumToStr(this._configurations.defaultCurrency),
      this._configurations.user?.id,
    );
  }

  searchCategories(
    filter: SearchCategoryFilterInputs,
  ): Promise<Contracts.Result<DTO.ISearchableDTO<Array<DTO.ICategoryDTO>> | undefined>> {
    return this._context.searchCategories(filter).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'CategoryServices.searchCategories',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.ICategoryDTO>> | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.ICategoryDTO>> | undefined>;
      }
    });
  }

  addCategory(data: Partial<DTO.ICategoryDTO>): Promise<Contracts.Result<DTO.ICategoryDTO | undefined>> {
    return this._context.addCategory(data as Partial<Entities.Category>).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'CategoryServices.addCategory',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ICategoryDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ICategoryDTO | undefined>;
      }
    });
  }
  updateCategory(data: Partial<DTO.ICategoryDTO>): Promise<Contracts.Result<DTO.ICategoryDTO | undefined>> {
    return this._context.updateCategory(data as Partial<Entities.Category>).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'CategoryServices.updateCategory',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ICategoryDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ICategoryDTO | undefined>;
      }
    });
  }
  getCategory(id: string): Promise<Contracts.Result<DTO.ICategoryDTO>> {
    return this._context.getCategory(id).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'CategoryServices.getCategory',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ICategoryDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ICategoryDTO>;
      }
    });
  }

  deleteCategory(id: string): Promise<Contracts.Result<boolean>> {
    return this._context.deleteCategory(id).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'CategoryServices.deleteCategory',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }
}
