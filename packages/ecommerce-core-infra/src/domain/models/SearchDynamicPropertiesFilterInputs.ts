import { DynamicPropertyTypes } from './Enums';
import { HasPaginationInputs } from './HasPaginationInputs';
import { HasResponseGroupInputs } from './HasResponseGroupInputs';

export type SearchDynamicPropertiesFilterInputs = Partial<
  HasPaginationInputs &
    HasResponseGroupInputs & {
      objectType: DynamicPropertyTypes;
      objectTypes: Array<DynamicPropertyTypes>;
      objectIds: Array<string>;
      keyword: string;
      searchPhrase: string;
      languageCode: string;
    }
>;
