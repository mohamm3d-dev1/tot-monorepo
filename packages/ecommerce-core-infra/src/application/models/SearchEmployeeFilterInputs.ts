import { HasPaginationInputs } from './HasPaginationInputs';
import { HasResponseGroupInputs } from './HasResponseGroupInputs';
import { SearchMemberFilterInputs } from './SearchMemberFilterInputs';

export type SearchEmployeeFilterInputs = Partial<
  HasPaginationInputs & HasResponseGroupInputs & SearchMemberFilterInputs
>;
