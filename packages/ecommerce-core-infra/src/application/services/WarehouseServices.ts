import _ from 'lodash';

import { Entities } from '../../domain';

import { IWarehouseService } from '../contracts';
import { Utils } from '../common';
import { Contracts, DTO } from '../types';
import { SearchWarehouseFilterInputs } from '../models';

export class WarehouseServices extends IWarehouseService {
  protected setContext() {
    this._context = new this._repos.WarehouseRepository(
      this._client,
      this._configurations.selectedStoreId,
      this._configurations.selectedCatalogId,
      Utils.convertEnumToStr(this._configurations.defaultCultureName),
      Utils.convertEnumToStr(this._configurations.defaultCurrency),
      this._configurations.user?.id,
    );
  }
  searchWarehouses(
    filter: SearchWarehouseFilterInputs,
  ): Promise<Contracts.Result<DTO.ISearchableDTO<Array<DTO.IFulfillmentCenterDTO>> | undefined>> {
    return this._context.searchWarehouses(filter).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'WarehouseServices.searchWarehouses',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IFulfillmentCenterDTO>> | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<
          DTO.ISearchableDTO<Array<DTO.IFulfillmentCenterDTO>> | undefined
        >;
      }
    });
  }

  addWarehouse(
    data: Partial<DTO.IFulfillmentCenterDTO>,
  ): Promise<Contracts.Result<DTO.IFulfillmentCenterDTO | undefined>> {
    return this._context.addWarehouse(data as Partial<Entities.FulfillmentCenter>).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'WarehouseServices.addWarehouse',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IFulfillmentCenterDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IFulfillmentCenterDTO | undefined>;
      }
    });
  }

  updateWarehouse(
    data: Partial<DTO.IFulfillmentCenterDTO>,
  ): Promise<Contracts.Result<DTO.IFulfillmentCenterDTO | undefined>> {
    return this._context.updateWarehouse(data as Partial<Entities.FulfillmentCenter>).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'WarehouseServices.updateWarehouse',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IFulfillmentCenterDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IFulfillmentCenterDTO | undefined>;
      }
    });
  }

  getWarehouse(id: string): Promise<Contracts.Result<DTO.IFulfillmentCenterDTO>> {
    return this._context.getWarehouse(id).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'WarehouseServices.getWarehouse',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IFulfillmentCenterDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IFulfillmentCenterDTO>;
      }
    });
  }

  deleteWarehouse(id: string): Promise<Contracts.Result<boolean>> {
    return this._context.deleteWarehouse(id).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'WarehouseServices.deleteWarehouse',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }

  getProductFulfillmentCenters(productId: string): Promise<Contracts.Result<Array<DTO.IProductFulfillmentCenterDTO>>> {
    return this._context.getProductFulfillmentCenters(productId).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'WarehouseServices.getProductFulfillmentCenters',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<Array<DTO.IProductFulfillmentCenterDTO>>;
      } else {
        return { data: result.data } as Contracts.Result<Array<DTO.IProductFulfillmentCenterDTO>>;
      }
    });
  }

  addProductFulfillmentCenters(
    productId: string,
    data: Partial<DTO.IProductFulfillmentCenterDTO>,
  ): Promise<Contracts.Result<DTO.IProductFulfillmentCenterDTO>> {
    return this._context
      .manageProductFulfillmentCenter(productId, data as Partial<Entities.ProductFulfillmentCenter>)
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'WarehouseServices.addProductFulfillmentCenters',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Contracts.Result<DTO.IProductFulfillmentCenterDTO>;
        } else {
          return { data: result.data } as Contracts.Result<DTO.IProductFulfillmentCenterDTO>;
        }
      });
  }

  updateProductFulfillmentCenters(
    productId: string,
    data: Partial<DTO.IProductFulfillmentCenterDTO>,
  ): Promise<Contracts.Result<DTO.IProductFulfillmentCenterDTO>> {
    return this._context
      .manageProductFulfillmentCenter(productId, data as Partial<Entities.ProductFulfillmentCenter>)
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'WarehouseServices.updateProductFulfillmentCenters',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Contracts.Result<DTO.IProductFulfillmentCenterDTO>;
        } else {
          return { data: result.data } as Contracts.Result<DTO.IProductFulfillmentCenterDTO>;
        }
      });
  }

  deleteProductFulfillmentCenters(
    productId: string,
    data: Partial<DTO.IProductFulfillmentCenterDTO>,
  ): Promise<Contracts.Result<DTO.IProductFulfillmentCenterDTO>> {
    return this._context
      .manageProductFulfillmentCenter(productId, data as Partial<Entities.ProductFulfillmentCenter>)
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'WarehouseServices.deleteProductFulfillmentCenters',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Contracts.Result<DTO.IProductFulfillmentCenterDTO>;
        } else {
          return { data: result.data } as Contracts.Result<DTO.IProductFulfillmentCenterDTO>;
        }
      });
  }
}
