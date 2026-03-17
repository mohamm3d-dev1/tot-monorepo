import { DynamicPropertyTypes } from './Enums';
import { HasPaginationInputs } from './HasPaginationInputs';
import { HasResponseGroupInputs } from './HasResponseGroupInputs';

export type SearchCatalogDictionaryItemsFilterInputs = Partial<
  HasPaginationInputs &
    HasResponseGroupInputs & {
      propertyIds: Array<string>;
      catalogIds: Array<string>;
      objectType: string;
      objectTypes: Array<string>;
      objectIds: Array<string>;
      keyword: string;
      searchPhrase: string;
      languageCode: string;
    }
>;
