import { HasPaginationInputs } from './HasPaginationInputs';
import { HasResponseGroupInputs } from './HasResponseGroupInputs';

export type SearchCategoryFilterInputs = Partial<
  HasPaginationInputs &
    HasResponseGroupInputs & {
      storeId: string;
      catalogId: string;
      catalogIds: Array<string>;
      outline: string;
      outlines: Array<string>;
      terms: Array<string>;
      userGroups: Array<string>;
      isFuzzySearch: boolean;
      rawQuery: string;
      includeFields: Array<string>;
      searchPhrase: string;
      keyword: string;
      objectType: string;
      objectTypes: Array<string>;
      objectIds: Array<string>;
      languageCode: string;
    }
>;
