import { HasPaginationInputs } from './HasPaginationInputs';
import { HasResponseGroupInputs } from './HasResponseGroupInputs';

export type SearchDynamicPropertiesFilterInputs = Partial<
  HasPaginationInputs &
    HasResponseGroupInputs & {
      objectType: string;
      objectTypes: Array<string>;
      objectIds: Array<string>;
      keyword: string;
      searchPhrase: string;
      languageCode: string;
    }
>;

