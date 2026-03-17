import { IRepositories } from '../../domain';
import { IBaseService } from '.';
import { Result } from './Result';
import { DTO, Models } from '../types';

export abstract class IPriceService extends IBaseService<IRepositories.IPriceRepository> {
  abstract searchPriceLists(
    filter: Models.SearchPriceListFilterInputs,
  ): Promise<Result<DTO.ISearchableDTO<Array<DTO.IPriceListDTO>> | undefined>>;

  abstract searchPriceListProducts(
    filter: Models.SearchPriceListProductsFilterInputs,
  ): Promise<Result<DTO.ISearchableDTO<Array<DTO.IProductPriceDTO>> | undefined>>;

  abstract searchPriceAssignments(
    filter: Models.SearchPriceAssignmentFilterInputs,
  ): Promise<Result<DTO.ISearchableDTO<Array<DTO.IPriceAssignmentDTO>> | undefined>>;

  abstract getCurrencies(): Promise<Result<Array<DTO.ICurrencyDTO>>>;

  abstract addPriceList(data: Partial<DTO.IPriceListDTO>): Promise<Result<DTO.IPriceListDTO | undefined>>;

  abstract updatePriceList(data: Partial<DTO.IPriceListDTO>): Promise<Result<boolean | undefined>>;

  abstract deletePriceList(id: string): Promise<Result<boolean>>;

  abstract addPriceAssignment(
    data: Partial<DTO.IPriceAssignmentDTO>,
  ): Promise<Result<DTO.IPriceAssignmentDTO | undefined>>;

  abstract updatePriceAssignment(data: Partial<DTO.IPriceAssignmentDTO>): Promise<Result<boolean | undefined>>;

  abstract deletePriceAssignment(id: string): Promise<Result<boolean>>;

  abstract getProductPriceWidget(productId: string, catalogId: string): Promise<Result<Array<DTO.IPriceDTO>>>;

  abstract getProductPriceLists(productId: string): Promise<Result<Array<DTO.IPriceListDTO>>>;

  abstract addProductPriceLists(
    data: Partial<DTO.IProductPriceDTO>,
    productId: string,
  ): Promise<Result<DTO.IProductPriceDTO | undefined>>;

  abstract updateProductPriceLists(
    data: Partial<DTO.IProductPriceDTO>,
    productId: string,
  ): Promise<Result<DTO.IProductPriceDTO | undefined>>;

  abstract deleteProductPriceLists(Id: string): Promise<Result<boolean>>;

  abstract deletePriceListProducts(id: string, priceListId: string): Promise<Result<boolean>>;

  abstract newPriceAssignment(): Promise<Result<DTO.IPriceAssignmentDTO | undefined>>;

  abstract getPriceAssignment(id: string): Promise<Result<DTO.IPriceAssignmentDTO | undefined>>;

  abstract getPriceList(id: string): Promise<Result<DTO.IPriceListDTO | undefined>>;
}
