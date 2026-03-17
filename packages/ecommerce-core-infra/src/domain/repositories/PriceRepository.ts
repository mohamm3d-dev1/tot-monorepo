import { Currency, Price, PriceAssignment, PriceList, ProductPrice, SearchableEntity } from '../entities';
import { Result, SearchPriceListFilterInputs, SearchPriceAssignmentFilterInputs } from '../models';
import { IEntityBaseRepository } from './EntityBaseRepository';

export interface IPriceRepository extends IEntityBaseRepository {
  searchPriceLists: (
    filter: SearchPriceListFilterInputs,
  ) => Promise<Result<SearchableEntity<Array<PriceList>> | undefined>>;

  searchPriceListProducts: (
    filter: SearchPriceListFilterInputs,
  ) => Promise<Result<SearchableEntity<Array<ProductPrice>> | undefined>>;

  searchPriceAssignments: (
    filter: SearchPriceAssignmentFilterInputs,
  ) => Promise<Result<SearchableEntity<Array<PriceAssignment>> | undefined>>;

  getCurrencies: () => Promise<Result<Array<Currency>>>;

  addPriceList: (data: Partial<PriceList>) => Promise<Result<PriceList | undefined>>;

  updatePriceList: (data: Partial<PriceList>) => Promise<Result<boolean | undefined>>;

  deletePriceList: (id: string) => Promise<Result<boolean>>;

  addPriceAssignment: (data: Partial<PriceAssignment>) => Promise<Result<PriceAssignment | undefined>>;

  updatePriceAssignment: (data: Partial<PriceAssignment>) => Promise<Result<boolean | undefined>>;

  deletePriceAssignment: (id: string) => Promise<Result<boolean>>;

  deletePriceListProducts: (id: string, priceListId: string) => Promise<Result<boolean>>;

  getProductPriceWidget: (productId: string, catalogId: string) => Promise<Result<Array<Price>>>;

  getProductPriceLists: (productId: string) => Promise<Result<Array<PriceList>>>;

  getPriceList: (id: string) => Promise<Result<PriceList | undefined>>;

  updateProductPriceLists: (
    data: Partial<ProductPrice>,
    productId: string,
  ) => Promise<Result<ProductPrice | undefined>>;

  addProductPriceLists: (data: Partial<ProductPrice>, productId: string) => Promise<Result<ProductPrice | undefined>>;

  deleteProductPriceLists: (id: string) => Promise<Result<boolean>>;

  newPriceAssignment: () => Promise<Result<PriceAssignment | undefined>>;

  getPriceAssignment: (id: string) => Promise<Result<PriceAssignment | undefined>>;
}
