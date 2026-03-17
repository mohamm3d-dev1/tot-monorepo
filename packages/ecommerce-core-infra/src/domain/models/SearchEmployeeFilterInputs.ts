import { HasPaginationInputs } from './HasPaginationInputs';
import { HasResponseGroupInputs } from './HasResponseGroupInputs';
import { SearchMembersFilterInputs } from './SearchMembersFilterInputs';

export type SearchEmployeeFilterInputs = Partial<
  HasPaginationInputs & HasResponseGroupInputs & SearchMembersFilterInputs
>;
