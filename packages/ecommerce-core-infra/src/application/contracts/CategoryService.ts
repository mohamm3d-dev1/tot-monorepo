import { IRepositories } from '../../domain';
import { IBaseService } from '.';
import { Result } from './Result';
import { DTO, Models } from '../types';

export abstract class ICategoryService extends IBaseService<IRepositories.ICategoryRepository> {
  abstract searchCategories(
    filter: Models.SearchCategoryFilterInputs,
  ): Promise<Result<DTO.ISearchableDTO<Array<DTO.ICategoryDTO>> | undefined>>;

  abstract addCategory(data: Partial<DTO.ICategoryDTO>): Promise<Result<DTO.ICategoryDTO | undefined>>;

  abstract getCategory(id: string): Promise<Result<DTO.ICategoryDTO>>;

  abstract updateCategory(data: Partial<DTO.ICategoryDTO>): Promise<Result<DTO.ICategoryDTO | undefined>>;

  abstract deleteCategory(id: string): Promise<Result<boolean>>;
}
