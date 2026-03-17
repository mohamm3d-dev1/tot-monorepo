import { Contracts, DTO } from '../types';
import { ICategoryService } from '../contracts';
import { Utils } from '../common';
import { SEOServices } from './SEOServices';
import { Models } from '../../g-domain';

export class CategoryServices extends ICategoryService {
  private _seoRepository = new SEOServices(this._configurations, this._repos, this._client);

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

  getCategories(
    after: string | undefined = '0',
    first: number | undefined = 10,
    displayInStock: boolean = false,
    keyword: string | undefined = undefined,
    filter: string | undefined = undefined,
    fuzzy: boolean | undefined,
    fuzzyLevel: number | undefined,
    sort: string | undefined,
    categoryIds: string[],
    type: Models.CategoryQueryTypes = 'short',
    level?: number,
    descriptionType:string|null=null
  ): Promise<Contracts.Result<DTO.ICategoryConnectionDTO>> {
    return this._context
      .getCategories(type, after, first, displayInStock, keyword, filter, fuzzy, fuzzyLevel, sort, categoryIds, level,descriptionType)
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CategoryServices.getCategories',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Contracts.Result<DTO.ICategoryConnectionDTO>;
        } else {
          const connectionData: Contracts.Result<DTO.ICategoryConnectionDTO> = {
            data: result.data,
            error: undefined,
          };

          return connectionData;
        }
      });
  }

  async getCategoryBySlug(slug: string): Promise<Contracts.Result<DTO.ICategoryConnectionDTO>> {
    return this._seoRepository.getEntityInfoBySlug(slug).then(_categorySEOInfo => {
      if (_categorySEOInfo.error || !_categorySEOInfo.data || _categorySEOInfo.data.length <= 0) {
        return {
          error: {
            code: 'CategoryServices.getCategoryBySlug',
            message: _categorySEOInfo.error?.message,
            trace: [_categorySEOInfo.error],
          },
        } as Contracts.Result<DTO.ICategoryConnectionDTO>;
      } else {
      }

      return this.getCategories('0', 10, false, undefined, undefined, undefined, undefined, undefined, [
        _categorySEOInfo.data[0].objectId || '',
      ]);
    });
  }

    getCategoryById(id: string): Promise<Models.Result<DTO.ICategoryDTO>> {
      return this._context.getCategoryById(id)
            .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CategoryServices.getCategoryById',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Contracts.Result<DTO.ICategoryDTO>;
        } else {
          const connectionData: Contracts.Result<DTO.ICategoryDTO> = {
            data: result.data,
            error: undefined,
          };

          return connectionData;
        }
      });
  }
  getChildCategories(maxLevel?: number, categoryId?: string, onlyActive?: boolean, productFilter?: string): Promise<Models.Result<Array<DTO.ICategoryDTO>>> {
    return this._context.getChildCategories(maxLevel, categoryId, onlyActive, productFilter)
            .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CategoryServices.getChildCategories',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Contracts.Result<Array<DTO.ICategoryDTO>>;
        } else {
          const connectionData: Contracts.Result<Array<DTO.ICategoryDTO>> = {
            data: result.data,
            error: undefined,
          };

          return connectionData;
        }
      });
  }
}
