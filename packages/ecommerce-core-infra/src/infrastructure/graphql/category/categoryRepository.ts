import { IRepositories, Models, Entities } from '../../../g-domain';
import { searchCategoriesQueryDocument,getCategoryQueryDocument } from './documents';

export class CategoryRepository extends IRepositories.IEntityBaseRepository implements IRepositories.ICategoryRepository {
  constructor(
    context: IRepositories.IClient,
    storeId?: string,
    catalogId?: string,
    cultureName?: string,
    currencyCode?: string,
    userId?: string,
  ) {
    super(context, storeId, catalogId, cultureName, currencyCode, userId);
  }

  getCategories = (
    type: Models.CategoryQueryTypes = 'short',
    after?: string | undefined,
    first?: number | undefined,
    displayInStock: boolean = false,
    keyword?: string | undefined,
    filter?: any | undefined,
    fuzzy?: boolean | undefined,
    fuzzyLevel?: number | undefined,
    sort?: string | undefined,
    categoryIds?: string[] | undefined,
    level?: number,
    descriptionType:string|null=null
  ): Promise<Models.Result<Entities.CategoryConnection>> => {
    const queryDocument = searchCategoriesQueryDocument(type, level,descriptionType);
    return this._context
      .get<Required<Pick<Entities.Query, 'categories'>>, Entities.QueryCategoriesArgs>({
        query: queryDocument,
        variables: {
          storeId: this.storeId,
          cultureName: this.cultureName,
          currencyCode: this.currencyCode,
          userId: this.userId,
          sort,
          fuzzy,
          fuzzyLevel,
          query: keyword,
          filter,
          first,
          after,
          categoryIds,
        },
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CategoryRepository.getCategories',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.CategoryConnection>;
        } else {
          return { data: result?.data.categories } as Models.Result<Entities.CategoryConnection>;
        }
      });
  };

    getCategoryById = (id: string): Promise<Models.Result<Entities.Category>> => {
      const queryDocument = getCategoryQueryDocument(id);
      return this._context
        .get<Required<Pick<Entities.Query, 'category'>>, Entities.QueryChildCategoriesArgs>({
          query: queryDocument,
          variables: {
            storeId: this.storeId,
            userId: this.userId,
            cultureName: this.cultureName,
            currencyCode: this.currencyCode,
          },
        })
        .then(result => {
          if (result.error) {
            return {
              error: {
                code: 'CategoryRepository.getCategory',
                message: result.error?.message,
                trace: [result.error],
              },
            } as Models.Result<Entities.Category>;
          } else {
            return { data: result.data?.category } as Models.Result<Entities.Category>;
          }
        });
    };
  
    getChildCategories = (
      maxLevel = 0,
      categoryId?: string,
      onlyActive?: boolean,
      productFilter?: string,
    ): Promise<Models.Result<Array<Entities.Category>>> => {
      const queryDocument = getCategoryQueryDocument(categoryId, maxLevel);
      return this._context
        .get<Required<Pick<Entities.Query, 'category' | 'childCategories'>>, Entities.ChildCategoriesQueryResponseType>({
          query: queryDocument,
          variables: {
            storeId: this.storeId,
            userId: this.userId,
            cultureName: this.cultureName,
            currencyCode: this.currencyCode,
            maxLevel,
            onlyActive,
            productFilter,
          },
        })
        .then(result => {
          if (result.error) {
            return {
              error: {
                code: 'CategoryRepository.getChildCategories',
                message: result.error?.message,
                trace: [result.error],
              },
            } as Models.Result<Array<Entities.Category>>;
          } else {
            return {
              data: result.data?.childCategories.childCategories,
            } as Models.Result<Array<Entities.Category>>;
          }
        });
    };
}
