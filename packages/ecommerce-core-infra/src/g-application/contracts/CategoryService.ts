import { IRepositories, Models } from '../../g-domain';
import { DTO } from '../types';
import { IBaseService } from './BaseService';

export abstract class ICategoryService extends IBaseService<IRepositories.ICategoryRepository> {
  abstract getCategories(
    after: string | undefined,
    first: number | undefined,
    displayInStock: boolean,
    keyword: string | undefined,
    filter: any,
    fuzzy: boolean | undefined,
    fuzzyLevel: number | undefined,
    sort: string | undefined,
    categoryIds: string[] | undefined,
    type?: Models.CategoryQueryTypes,
    level?: number,
    descriptionType?:string|null
  ): Promise<Models.Result<DTO.ICategoryConnectionDTO>>;

  abstract getCategoryBySlug(slug: string): Promise<Models.Result<DTO.ICategoryConnectionDTO>>;

  abstract getCategoryById(id: string) : Promise<Models.Result<DTO.ICategoryDTO>>;

  abstract getChildCategories(
    maxLevel?: number,
    categoryId?: string,
    onlyActive?: boolean,
    productFilter?: string,
  ) : Promise<Models.Result<Array<DTO.ICategoryDTO>>>;
}
