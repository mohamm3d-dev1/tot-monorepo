import { IReviewService } from '../contracts';
import { Utils } from '../common';
import { Contracts, DTO } from '../types';
import { SearchReviewFilterInputs } from '../models';

export class ReviewServices extends IReviewService {
  protected setContext() {
    this._context = new this._repos.ReviewRepository(
      this._client,
      this._configurations.selectedStoreId,
      this._configurations.selectedCatalogId,
      Utils.convertEnumToStr(this._configurations.defaultCultureName),
      Utils.convertEnumToStr(this._configurations.defaultCurrency),
      this._configurations.user?.id,
    );
  }
  searchReviews(
    filter: SearchReviewFilterInputs,
  ): Promise<Contracts.Result<DTO.ISearchableDTO<Array<DTO.IReviewDTO>> | undefined>> {
    return this._context.searchReviews(filter).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'ReviewServices.searchReviews',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IReviewDTO>> | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IReviewDTO>> | undefined>;
      }
    });
  }
  deleteReview(Ids: Array<string>): Promise<Contracts.Result<boolean>> {
    return this._context.deleteReview(Ids).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'ReviewServices.deleteReview',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }
  updateReviewStatus(status: 'reset' | 'reject' | 'approve', id: string): Promise<Contracts.Result<boolean>> {
    return this._context.updateReviewStatus(status, id).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'ReviewServices.updateReviewStatus',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }
}
