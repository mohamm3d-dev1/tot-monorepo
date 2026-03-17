import { ListEntrySearchResult, SearchableEntity } from '../entities';
import { Result, SearchListEntryFilterInputs } from '../models';
import { IEntityBaseRepository } from './EntityBaseRepository';

export interface IListEntryRepository extends IEntityBaseRepository {
  searchListEntries: (filter: SearchListEntryFilterInputs) => Promise<Result<ListEntrySearchResult>>;
}
