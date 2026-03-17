import { HasPaginationInputs } from './HasPaginationInputs';
import { HasResponseGroupInputs } from './HasResponseGroupInputs';

export type SearchPriceListFilterInputs = Partial<
  HasPaginationInputs &
    HasResponseGroupInputs & {
      currencies?: Array<string>;
      objectType?: string;
      objectTypes?: Array<string>;
      objectIds?: Array<string>;
      keyword?: string;
      searchPhrase?: string;
      languageCode?: string;
    }
>;
