import { Review, SearchableEntity } from '../entities';
import { Result, SearchReviewsFilterInputs } from '../models';
import { IEntityBaseRepository } from './EntityBaseRepository';

export interface IReviewRepository extends IEntityBaseRepository {
  searchReviews: (filter: SearchReviewsFilterInputs) => Promise<Result<SearchableEntity<Array<Review>> | undefined>>;
  deleteReview: (ids: Array<string>) => Promise<Result<boolean>>;
  updateReviewStatus: (status: 'reset' | 'reject' | 'approve', id: string) => Promise<Result<boolean>>;
}
