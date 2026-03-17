import { HasPaginationInputs } from './HasPaginationInputs';
import { HasResponseGroupInputs } from './HasResponseGroupInputs';

export type SearchCustomerSegmentsFilterInputs = Partial<
  HasPaginationInputs &
    HasResponseGroupInputs & {
      isActive?: boolean;
      objectType?: string;
      objectTypes?: Array<string>;
      objectIds?: Array<string>;
      keyword?: string;
      searchPhrase?: string;
      languageCode?: string;
    }
>;
