import { HasPaginationInputs } from './HasPaginationInputs';
import { HasResponseGroupInputs } from './HasResponseGroupInputs';
import { SearchMemberFilterInputs } from './SearchMemberFilterInputs';

export type SearchCustomerFilterInputs = Partial<
  HasPaginationInputs & HasResponseGroupInputs & SearchMemberFilterInputs
>;
