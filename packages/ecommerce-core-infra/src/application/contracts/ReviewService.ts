import { IRepositories } from '../../domain';
import { IBaseService } from '.';
import { Result } from './Result';
import { DTO, Models } from '../types';

export abstract class IReviewService extends IBaseService<IRepositories.IReviewRepository> {
  abstract searchReviews(
    filter: Models.SearchReviewFilterInputs,
  ): Promise<Result<DTO.ISearchableDTO<Array<DTO.IReviewDTO>> | undefined>>;

  abstract deleteReview(Ids: Array<string>): Promise<Result<boolean>>;

  abstract updateReviewStatus(status: 'reset' | 'reject' | 'approve', id: string): Promise<Result<boolean>>;
}
