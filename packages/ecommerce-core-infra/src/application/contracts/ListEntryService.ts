import { IRepositories } from '../../domain';
import { DTO, Models } from '../types';
import { IBaseService } from '.';
import { Result } from './Result';

export abstract class IListEntryService extends IBaseService<IRepositories.IListEntryRepository> {
  abstract searchListEntries(
    filter: Models.SearchListEntryFilterInputs,
  ): Promise<Result<DTO.IListEntrySearchResultDTO>>;
}
