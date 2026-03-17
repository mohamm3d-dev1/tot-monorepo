import { HasPaginationInputs } from './HasPaginationInputs';
import { HasResponseGroupInputs } from './HasResponseGroupInputs';

export type SearchPriceAssignmentFilterInputs = Partial<
  HasPaginationInputs &
    HasResponseGroupInputs & {
      priceListId?: string;
      catalogIds?: Array<string>;
      storeIds?: Array<string>;
      priceListIds?: Array<string>;
      objectType?: string;
      objectTypes?: Array<string>;
      objectIds?: Array<string>;
      keyword?: string;
      searchPhrase?: string;
      languageCode?: string;
    }
>;
