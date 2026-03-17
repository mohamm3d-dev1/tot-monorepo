import { DynamicPropertyTypes } from './Enums';
import { HasPaginationInputs } from './HasPaginationInputs';
import { HasResponseGroupInputs } from './HasResponseGroupInputs';

export type SearchDictionaryItemsFilterInputs = Partial<
  HasPaginationInputs &
    HasResponseGroupInputs & {
      propertyId: string;
      objectType: DynamicPropertyTypes;
      objectTypes: Array<DynamicPropertyTypes>;
      objectIds: Array<string>;
      keyword: string;
      searchPhrase: string;
      languageCode: string;
    }
>;
