import { IRepositories } from '../../domain';
import { IBaseService } from '.';
import { Result } from './Result';
import { DTO, Models } from '../types';

export abstract class IProductService extends IBaseService<IRepositories.IProductRepository> {
  abstract searchProducts(
    filter: Models.SearchProductFilterInputs,
  ): Promise<Result<DTO.ISearchableDTO<Array<DTO.IProductDTO>> | undefined>>;

  abstract getProduct(id: string, responseGroup?: string): Promise<Result<DTO.IProductDTO>>;

  abstract addProduct(data: Partial<DTO.IProductDTO>): Promise<Result<DTO.IProductDTO | undefined>>;

  abstract updateProduct(data: Partial<DTO.IProductDTO>): Promise<Result<DTO.IProductDTO | undefined>>;

  abstract deleteProduct(id: string): Promise<Result<boolean>>;

  abstract getCatalogProductProperties(catalogId: string): Promise<Result<DTO.IProductDTO>>;
}
