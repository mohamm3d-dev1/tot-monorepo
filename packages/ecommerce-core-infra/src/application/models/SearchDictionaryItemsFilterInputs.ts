import { HasPaginationInputs } from './HasPaginationInputs';
import { HasResponseGroupInputs } from './HasResponseGroupInputs';

export type SearchDictionaryItemsFilterInputs = Partial<
  HasPaginationInputs &
    HasResponseGroupInputs & {
      propertyId: string;
      objectType: string;
      objectTypes: Array<string>;
      objectIds: Array<string>;
      keyword: string;
      searchPhrase: string;
      languageCode: string;
    }
>;
