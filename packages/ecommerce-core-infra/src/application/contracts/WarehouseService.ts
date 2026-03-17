import { IRepositories } from '../../domain';
import { IBaseService } from '.';
import { Result } from './Result';
import { DTO, Models } from '../types';

export abstract class IWarehouseService extends IBaseService<IRepositories.IWarehouseRepository> {
  abstract searchWarehouses(
    filter: Models.SearchWarehouseFilterInputs,
  ): Promise<Result<DTO.ISearchableDTO<Array<DTO.IFulfillmentCenterDTO>> | undefined>>;

  abstract addWarehouse(
    data: Partial<DTO.IFulfillmentCenterDTO>,
  ): Promise<Result<DTO.IFulfillmentCenterDTO | undefined>>;

  abstract updateWarehouse(
    data: Partial<DTO.IFulfillmentCenterDTO>,
  ): Promise<Result<DTO.IFulfillmentCenterDTO | undefined>>;

  abstract deleteWarehouse(id: string): Promise<Result<boolean>>;

  abstract getWarehouse(id: string): Promise<Result<DTO.IFulfillmentCenterDTO>>;

  abstract getProductFulfillmentCenters(productId: string): Promise<Result<Array<DTO.IProductFulfillmentCenterDTO>>>;
  abstract addProductFulfillmentCenters(
    productId: string,
    data: Partial<DTO.IProductFulfillmentCenterDTO>,
  ): Promise<Result<DTO.IProductFulfillmentCenterDTO>>;

  abstract updateProductFulfillmentCenters(
    productId: string,
    data: Partial<DTO.IProductFulfillmentCenterDTO>,
  ): Promise<Result<DTO.IProductFulfillmentCenterDTO>>;

  abstract deleteProductFulfillmentCenters(
    productId: string,
    data: Partial<DTO.IProductFulfillmentCenterDTO>,
  ): Promise<Result<DTO.IProductFulfillmentCenterDTO>>;
}
