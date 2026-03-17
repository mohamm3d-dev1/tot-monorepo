import { HasPaginationInputs } from './HasPaginationInputs';
import { HasResponseGroupInputs } from './HasResponseGroupInputs';

export type SearchVideoFilterInputs = Partial<
  HasPaginationInputs &
    HasResponseGroupInputs & {
      ownerIds: string[];
      ownerType: string;
      objectType: string;
      objectTypes: string[];
      objectIds: string[];
      keyword: string;
      searchPhrase: string;
      languageCode: string;
    }
>;
