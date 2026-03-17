import { HasPaginationInputs } from './HasPaginationInputs';
import { HasResponseGroupInputs } from './HasResponseGroupInputs';
import { SearchMembersFilterInputs } from './SearchMembersFilterInputs';

export type SearchOrganizationFilterInputs = Partial<
  HasPaginationInputs & HasResponseGroupInputs & SearchMembersFilterInputs
>;
