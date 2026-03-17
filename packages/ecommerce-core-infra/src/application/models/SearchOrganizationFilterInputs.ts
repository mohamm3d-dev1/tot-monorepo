import { HasPaginationInputs } from './HasPaginationInputs';
import { HasResponseGroupInputs } from './HasResponseGroupInputs';
import { SearchMemberFilterInputs } from './SearchMemberFilterInputs';

export type SearchOrganizationFilterInputs = Partial<
  HasPaginationInputs & HasResponseGroupInputs & SearchMemberFilterInputs
>;
