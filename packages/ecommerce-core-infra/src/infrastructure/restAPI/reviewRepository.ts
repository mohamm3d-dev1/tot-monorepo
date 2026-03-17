import { IRepositories, Models, Entities, Common } from '../../domain';
export class ReviewRepository extends IRepositories.IEntityBaseRepository implements IRepositories.IReviewRepository {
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

  searchReviews = (
    filter: Models.SearchReviewsFilterInputs,
  ): Promise<Models.Result<Entities.SearchableEntity<Array<Entities.Review>> | undefined>> => {
    return this._context
      .post<Array<Entities.SearchableEntity<Array<Entities.Review>>> | undefined>({
        segmentPath: this.apiEndpoints.reviews.list,
        data: filter,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReviewRepository.searchReviews',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.SearchableEntity<Array<Entities.Review>> | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.SearchableEntity<Array<Entities.Review>> | undefined>;
        }
      });
  };
  deleteReview = (ids: Array<string>): Promise<Models.Result<boolean>> => {
    return this._context
      .delete<boolean>({
        segmentPath: `${this.apiEndpoints.reviews.delete}${Common.generateQueryString({ ids })}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReviewRepository.deleteReview',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<boolean>;
        } else {
          return {
            data: result.data,
          } as Models.Result<boolean>;
        }
      });
  };
  updateReviewStatus = (status: 'reset' | 'reject' | 'approve', id: string): Promise<Models.Result<boolean>> => {
    return this._context
      .post<boolean>({
        segmentPath: `${this.apiEndpoints.reviews.updateStatus.replace(':status', status)}`,
        data: [id],
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReviewRepository.updateReviewStatus',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<boolean>;
        } else {
          return {
            data: result.status === 204,
          } as Models.Result<boolean>;
        }
      });
  };
}
