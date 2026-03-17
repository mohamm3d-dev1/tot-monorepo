import _ from 'lodash';

import { Entities } from '../../domain';

import { IPriceService } from '../contracts';
import { Utils } from '../common';
import { Contracts, DTO } from '../types';
import {
  SearchPriceAssignmentFilterInputs,
  SearchPriceListFilterInputs,
  SearchPriceListProductsFilterInputs,
} from '../models';

export class PriceServices extends IPriceService {
  protected setContext() {
    this._context = new this._repos.PriceRepository(
      this._client,
      this._configurations.selectedStoreId,
      this._configurations.selectedCatalogId,
      Utils.convertEnumToStr(this._configurations.defaultCultureName),
      Utils.convertEnumToStr(this._configurations.defaultCurrency),
      this._configurations.user?.id,
    );
  }

  searchPriceLists(
    filter: SearchPriceListFilterInputs,
  ): Promise<Contracts.Result<DTO.ISearchableDTO<Array<DTO.IPriceListDTO>> | undefined>> {
    return this._context.searchPriceLists(filter).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'PriceServices.searchPriceLists',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IPriceListDTO>> | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IPriceListDTO>> | undefined>;
      }
    });
  }

  searchPriceListProducts(
    filter: SearchPriceListProductsFilterInputs,
  ): Promise<Contracts.Result<DTO.ISearchableDTO<Array<DTO.IProductPriceDTO>> | undefined>> {
    return this._context.searchPriceListProducts(filter).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'PriceServices.searchPriceListProducts',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IProductPriceDTO>> | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IProductPriceDTO>> | undefined>;
      }
    });
  }

  searchPriceAssignments(
    filter: SearchPriceAssignmentFilterInputs,
  ): Promise<Contracts.Result<DTO.ISearchableDTO<Array<DTO.IPriceAssignmentDTO>> | undefined>> {
    return this._context.searchPriceAssignments(filter).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'PriceServices.searchPriceAssignments',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IPriceAssignmentDTO>> | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<
          DTO.ISearchableDTO<Array<DTO.IPriceAssignmentDTO>> | undefined
        >;
      }
    });
  }

  getCurrencies(): Promise<Contracts.Result<Array<DTO.ICurrencyDTO>>> {
    return this._context.getCurrencies().then(result => {
      if (result.error) {
        return {
          error: {
            code: 'PriceServices.getCurrencies',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<Array<DTO.ICurrencyDTO>>;
      } else {
        return { data: result.data } as Contracts.Result<Array<DTO.ICurrencyDTO>>;
      }
    });
  }

  addPriceList(data: Partial<DTO.IPriceListDTO>): Promise<Contracts.Result<DTO.IPriceListDTO | undefined>> {
    return this._context.addPriceList(data).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'PriceServices.addPriceList',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IPriceListDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IPriceListDTO | undefined>;
      }
    });
  }
  updatePriceList(data: Partial<DTO.IPriceListDTO>): Promise<Contracts.Result<boolean | undefined>> {
    return this._context.updatePriceList(data).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'PriceServices.updatePriceList',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<boolean | undefined>;
      }
    });
  }

  deletePriceList(id: string): Promise<Contracts.Result<boolean>> {
    return this._context.deletePriceList(id).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'PriceServices.deletePriceList',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }
  deletePriceListProducts(id: string, priceListId: string): Promise<Contracts.Result<boolean>> {
    return this._context.deletePriceListProducts(id, priceListId).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'PriceServices.deletePriceListProducts',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }

  addPriceAssignment(
    data: Partial<DTO.IPriceAssignmentDTO>,
  ): Promise<Contracts.Result<DTO.IPriceAssignmentDTO | undefined>> {
    return this._context.addPriceAssignment(data).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'PriceServices.addPriceAssignment',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IPriceAssignmentDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IPriceAssignmentDTO | undefined>;
      }
    });
  }

  updatePriceAssignment(data: Partial<DTO.IPriceAssignmentDTO>): Promise<Contracts.Result<boolean | undefined>> {
    return this._context.updatePriceAssignment(data).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'PriceServices.updatePriceAssignment',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<boolean | undefined>;
      }
    });
  }

  deletePriceAssignment(id: string): Promise<Contracts.Result<boolean>> {
    return this._context.deletePriceAssignment(id).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'PriceServices.deletePriceAssignment',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }

  getProductPriceWidget(productId: string, catalogId: string): Promise<Contracts.Result<Array<DTO.IPriceDTO>>> {
    return this._context.getProductPriceWidget(productId, catalogId).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'PriceServices.getProductPriceWidget',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<Array<DTO.IPriceDTO>>;
      } else {
        return { data: result.data } as Contracts.Result<Array<DTO.IPriceDTO>>;
      }
    });
  }

  getProductPriceLists(productId: string): Promise<Contracts.Result<Array<DTO.IPriceListDTO>>> {
    return this._context.getProductPriceLists(productId).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'PriceServices.getProductPriceLists',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<Array<DTO.IPriceListDTO>>;
      } else {
        return { data: result.data } as Contracts.Result<Array<DTO.IPriceListDTO>>;
      }
    });
  }

  deleteProductPriceLists(id: string): Promise<Contracts.Result<boolean>> {
    return this._context.deleteProductPriceLists(id).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'PriceServices.deleteProductPriceLists',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }

  addProductPriceLists(
    data: Partial<DTO.IProductPriceDTO>,
    productId: string,
  ): Promise<Contracts.Result<DTO.IProductPriceDTO>> {
    return this._context.addProductPriceLists(data as Partial<Entities.ProductPrice>, productId).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'PriceServices.addProductPriceLists',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IProductPriceDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IProductPriceDTO>;
      }
    });
  }

  updateProductPriceLists(
    data: Partial<DTO.IProductPriceDTO>,
    productId: string,
  ): Promise<Contracts.Result<DTO.IProductPriceDTO>> {
    return this._context.updateProductPriceLists(data as Partial<Entities.ProductPrice>, productId).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'PriceServices.updateProductPriceLists',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IProductPriceDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IProductPriceDTO>;
      }
    });
  }

  newPriceAssignment(): Promise<Contracts.Result<DTO.IPriceAssignmentDTO | undefined>> {
    return this._context.newPriceAssignment().then(result => {
      if (result.error) {
        return {
          error: {
            code: 'PriceServices.newPriceAssignment',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IPriceAssignmentDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IPriceAssignmentDTO | undefined>;
      }
    });
  }

  getPriceAssignment(id: string): Promise<Contracts.Result<DTO.IPriceAssignmentDTO | undefined>> {
    return this._context.getPriceAssignment(id).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'PriceServices.getPriceAssignment',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IPriceAssignmentDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IPriceAssignmentDTO | undefined>;
      }
    });
  }
  getPriceList(id: string): Promise<Contracts.Result<DTO.IPriceListDTO | undefined>> {
    return this._context.getPriceList(id).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'PriceServices.getPriceList',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IPriceListDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IPriceListDTO | undefined>;
      }
    });
  }
}
