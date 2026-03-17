import { HasPaginationInputs } from './HasPaginationInputs';
import { HasResponseGroupInputs } from './HasResponseGroupInputs';

export type SearchCatalogFilterInputs = Partial<
  HasPaginationInputs &
    HasResponseGroupInputs & {
      catalogIds: Array<string>;
      outerIds: Array<string>;
      objectType: string;
      objectTypes: Array<string>;
      objectIds: Array<string>;
      keyword: string;
      searchPhrase: string;
      languageCode: string;
    }
>;
