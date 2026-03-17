import { Category, CategoryConnection } from '../entities';
import { Models } from '..';
import { IEntityBaseRepository } from './EntityBaseRepository';

export interface ICategoryRepository extends IEntityBaseRepository {
  getCategories: (
    type?: Models.CategoryQueryTypes,
    /**Only return edges after the specified cursor. */
    after?: string,
    /**Specifies the maximum number of edges to return, starting after the cursor specified by 'after', or the first number of edges if 'after' is not specified. */
    first?: number,
    /**When the displayInStock query parameter is set to true the search endpoint will return only products in stock. */
    displayInStock?: boolean,
    /**The query parameter performs the full-text search */
    keyword?: string,
    /**This parameter applies a filter to the query results */
    filter?: any,
    /**When the fuzzy query parameter is set to true the search endpoint will also return products that contain slight differences to the search text. */
    fuzzy?: boolean,
    /**The fuzziness level is quantified in terms of the Damerau-Levenshtein distance, this distance being the number of operations needed to transform one word into another. */
    fuzzyLevel?: number,
    /**The sort expression */
    sort?: string,
    /**Categories Ids */
    categoryIds?: Array<string>,

    level?: number,
    descriptionType?:string|null
  ) => Promise<Models.Result<CategoryConnection>>;

    getCategoryById: (id: string) => Promise<Models.Result<Category>>;
  
    getChildCategories: (
      maxLevel?: number,
      categoryId?: string,
      onlyActive?: boolean,
      productFilter?: string,
    ) => Promise<Models.Result<Array<Category>>>;
}
