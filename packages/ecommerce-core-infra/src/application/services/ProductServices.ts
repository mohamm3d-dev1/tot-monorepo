
import { Entities } from '../../domain';

import { Utils } from '../common';
import { IProductService } from '../contracts';
import { SearchProductFilterInputs } from '../models';
import { Contracts, DTO } from '../types';

export class ProductServices extends IProductService {
  protected setContext() {
    this._context = new this._repos.ProductRepository(
      this._client,
      this._configurations.selectedStoreId,
      this._configurations.selectedCatalogId,
      Utils.convertEnumToStr(this._configurations.defaultCultureName),
      Utils.convertEnumToStr(this._configurations.defaultCurrency),
      this._configurations.user?.id,
    );
  }

  searchProducts(
    filter: SearchProductFilterInputs,
  ): Promise<Contracts.Result<DTO.ISearchableDTO<Array<DTO.IProductDTO>> | undefined>> {
    return this._context.searchProducts(filter).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'ProductServices.searchProducts',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IProductDTO>> | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IProductDTO>> | undefined>;
      }
    });
  }

  getProduct(id: string, responseGroup: string = 'Full'): Promise<Contracts.Result<DTO.IProductDTO>> {
    return this._context.getProduct(id, responseGroup).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'ProductServices.getProduct',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IProductDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IProductDTO>;
      }
    });
  }

  addProduct(data: Partial<DTO.IProductDTO>): Promise<Contracts.Result<DTO.IProductDTO | undefined>> {
    return this._context.addProduct(data as Partial<Entities.Product>).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'ProductServices.addProduct',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IProductDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IProductDTO | undefined>;
      }
    });
  }

  updateProduct(data: Partial<DTO.IProductDTO>): Promise<Contracts.Result<DTO.IProductDTO | undefined>> {
    return this._context.updateProduct(data as Partial<Entities.Product>).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'ProductServices.updateProduct',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IProductDTO | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IProductDTO | undefined>;
      }
    });
  }

  deleteProduct(id: string): Promise<Contracts.Result<boolean>> {
    return this._context.deleteProduct(id).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'ProductServices.deleteProduct',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }

  getCatalogProductProperties(catalogId: string): Promise<Contracts.Result<DTO.IProductDTO>> {
    return this._context.getCatalogProductProperties(catalogId).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'ProductServices.getCatalogProductProperties',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IProductDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IProductDTO>;
      }
    });
  }

}
