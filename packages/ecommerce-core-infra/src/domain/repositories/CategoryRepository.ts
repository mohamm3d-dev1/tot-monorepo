import { Category, SearchableEntity } from '../entities';
import { Result, SearchCategoryFilterInputs } from '../models';
import { IEntityBaseRepository } from './EntityBaseRepository';

export interface ICategoryRepository extends IEntityBaseRepository {
  searchCategories: (
    filter: SearchCategoryFilterInputs,
  ) => Promise<Result<SearchableEntity<Array<Category>> | undefined>>;

  addCategory: (data: Partial<Category>) => Promise<Result<Category | undefined>>;

  updateCategory: (data: Partial<Category>) => Promise<Result<Category | undefined>>;

  getCategory: (id: string) => Promise<Result<Category | undefined>>;

  deleteCategory: (id: string) => Promise<Result<boolean>>;
}
