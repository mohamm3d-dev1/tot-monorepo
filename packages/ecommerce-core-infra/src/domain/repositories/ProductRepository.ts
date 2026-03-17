import { Product, SearchableEntity } from '../entities';
import { Result, SearchProductFilterInputs } from '../models';
import { IEntityBaseRepository } from './EntityBaseRepository';

export interface IProductRepository extends IEntityBaseRepository {
  searchProducts: (filter: SearchProductFilterInputs) => Promise<Result<SearchableEntity<Array<Product>> | undefined>>;

  getProduct: (id: string, responseGroup?: string) => Promise<Result<Product>>;

  addProduct: (data: Partial<Product>) => Promise<Result<Product | undefined>>;

  updateProduct: (data: Partial<Product>) => Promise<Result<Product | undefined>>;

  deleteProduct: (id: string) => Promise<Result<boolean>>;

  getCatalogProductProperties: (catalogId: string) => Promise<Result<Product>>;
}
