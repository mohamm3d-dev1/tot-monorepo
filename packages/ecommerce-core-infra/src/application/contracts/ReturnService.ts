import { IRepositories } from '../../domain';
import { IBaseService } from '.';
import { Result } from './Result';
import { DTO, Models } from '../types';

export abstract class IReturnService extends IBaseService<IRepositories.IReturnRepository> {
  abstract searchReturns(
    filter: Models.SearchReturnsFilterInputs,
  ): Promise<Result<DTO.ISearchableDTO<Array<DTO.IReturnDTO>> | undefined>>;
}
