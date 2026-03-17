import { IRepositories } from '../../domain';
import { IBaseService } from '.';
import { Result } from './Result';
import { DTO, Models } from '../types';

export abstract class IStoreService extends IBaseService<IRepositories.IStoreRepository> {
  abstract searchStores(
    filter: Models.SearchStoreFilterInputs,
  ): Promise<Result<DTO.ISearchableDTO<Array<DTO.IStoreDTO>> | undefined>>;

  abstract getStore(id: string): Promise<Result<DTO.IStoreDTO> | undefined>;
}
