import { HasPaginationInputs } from './HasPaginationInputs';
import { HasResponseGroupInputs } from './HasResponseGroupInputs';

export type SearchReviewsFilterInputs = Partial<
  HasPaginationInputs &
    HasResponseGroupInputs & {
      entityIds: string[];
      entityType: string;
      reviewStatus: string[];
      storeId: string;
      startDate: string;
      endDate: string;
      startRating: number;
      endRating: number;
      userId: string;
      objectType: string;
      objectTypes: string[];
      objectIds: string[];
      keyword: string;
      searchPhrase: string;
      languageCode: string;
    }
>;
