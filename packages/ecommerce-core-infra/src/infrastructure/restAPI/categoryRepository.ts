import { IRepositories, Models, Entities, Common } from '../../domain';
export class CategoryRepository
  extends IRepositories.IEntityBaseRepository
  implements IRepositories.ICategoryRepository
{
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

  searchCategories = (
    filter: Models.SearchCategoryFilterInputs,
  ): Promise<Models.Result<Entities.SearchableEntity<Array<Entities.Category>> | undefined>> => {
    return this._context
      .post<Array<Entities.SearchableEntity<Array<Entities.Category>>> | undefined>({
        segmentPath: this.apiEndpoints.categories.list,
        data: filter,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CategoryRepository.searchCategories',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.SearchableEntity<Array<Entities.Category>> | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.SearchableEntity<Array<Entities.Category>> | undefined>;
        }
      });
  };

  addCategory = (data: Partial<Entities.Category>): Promise<Models.Result<Entities.Category | undefined>> => {
    return this._context
      .post<Entities.Category | undefined>({
        segmentPath: this.apiEndpoints.categories.create,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CategoryRepository.addCategory',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Category | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.Category | undefined>;
        }
      });
  };

  updateCategory = (data: Partial<Entities.Category>): Promise<Models.Result<Entities.Category | undefined>> => {
    return this._context
      .post<Entities.Category | undefined>({
        segmentPath: this.apiEndpoints.categories.update,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CategoryRepository.updateCategory',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Category | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.Category | undefined>;
        }
      });
  };

  getCategory = (id: string): Promise<Models.Result<Entities.Category>> => {
    return this._context
      .get<Entities.Category>({
        segmentPath: `${this.apiEndpoints.categories.details.replace(':id', id)}`,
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
          return {
            data: result.data,
          } as Models.Result<Entities.Category>;
        }
      });
  };

  deleteCategory = (id: string): Promise<Models.Result<boolean>> => {
    return this._context
      .delete<boolean>({
        segmentPath: `${this.apiEndpoints.categories.delete}${Common.generateQueryString({ ids: id })}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CategoryRepository.deleteCategory',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<boolean>;
        } else {
          return {
            data: !!result.data,
          } as Models.Result<boolean>;
        }
      });
  };
}
