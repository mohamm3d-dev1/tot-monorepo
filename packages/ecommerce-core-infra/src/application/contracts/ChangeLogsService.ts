import { IRepositories } from '../../domain';
import { IBaseService } from '.';
import { Result } from './Result';
import { DTO, Models } from '../types';

export abstract class IChangeLogsService extends IBaseService<IRepositories.IChangeLogRepository> {
  abstract searchChangeLogs(
    filter: Models.SearchChangeLogFilterInputs,
  ): Promise<Result<DTO.ISearchableDTO<Array<DTO.IOperationLogDTO>>>>;
}
