import { IRepositories, Models, Entities, Common } from '../../domain';
export class PriceRepository extends IRepositories.IEntityBaseRepository implements IRepositories.IPriceRepository {
  constructor(
    context: IRepositories.IClient,
    storeId?: string,
    catalogId?: string,
    cultureName?: string,
    currencyCode?: string,
    userId?: string,
  ) {
    super(context, storeId, catalogId, cultureName, currencyCode, userId);
  }

  searchPriceLists = (
    filter: Models.SearchPriceListFilterInputs,
  ): Promise<Models.Result<Entities.SearchableEntity<Array<Entities.PriceList>> | undefined>> => {
    const query = Common.generateQueryString(filter);

    return this._context
      .get<Array<Entities.SearchableEntity<Array<Entities.PriceList>>> | undefined>({
        segmentPath: `${this.apiEndpoints.pricesList.list}${query}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'PriceRepository.searchPriceLists',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.SearchableEntity<Array<Entities.PriceList>> | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.SearchableEntity<Array<Entities.PriceList>> | undefined>;
        }
      });
  };

  searchPriceListProducts = (
    filter: Models.SearchPriceListProductsFilterInputs,
  ): Promise<Models.Result<Entities.SearchableEntity<Array<Entities.ProductPrice>> | undefined>> => {
    const query = Common.generateQueryString(filter);

    return this._context
      .get<Entities.SearchableEntity<Array<Entities.ProductPrice>> | undefined>({
        segmentPath: `${this.apiEndpoints.pricesList.priceListProducts}${query}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'PriceRepository.searchPriceListProducts',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.SearchableEntity<Array<Entities.ProductPrice>> | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.SearchableEntity<Array<Entities.ProductPrice>> | undefined>;
        }
      });
  };

  searchPriceAssignments = (
    filter: Models.SearchPriceAssignmentFilterInputs,
  ): Promise<Models.Result<Entities.SearchableEntity<Array<Entities.PriceAssignment>> | undefined>> => {
    const query = Common.generateQueryString(filter);

    return this._context
      .get<Array<Entities.SearchableEntity<Array<Entities.PriceAssignment>>> | undefined>({
        segmentPath: `${this.apiEndpoints.assignments.list}${query}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'PriceRepository.searchPriceAssignments',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.SearchableEntity<Array<Entities.PriceAssignment>> | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.SearchableEntity<Array<Entities.PriceAssignment>> | undefined>;
        }
      });
  };

  getCurrencies = (): Promise<Models.Result<Array<Entities.Currency>>> => {
    return this._context
      .get<Array<Entities.Currency>>({
        segmentPath: this.apiEndpoints.currency.list,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'PriceRepository.getCurrencies',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Array<Entities.Currency>>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Array<Entities.Currency>>;
        }
      });
  };

  addPriceList = (data: Partial<Entities.PriceList>): Promise<Models.Result<Entities.PriceList | undefined>> => {
    return this._context
      .post<Entities.PriceList | undefined>({
        segmentPath: this.apiEndpoints.pricesList.create,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'PriceRepository.addPriceList',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.PriceList | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.PriceList | undefined>;
        }
      });
  };

  updatePriceList = (data: Partial<Entities.PriceList>): Promise<Models.Result<boolean | undefined>> => {
    return this._context
      .post<boolean | undefined>({
        segmentPath: this.apiEndpoints.pricesList.update,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'PriceRepository.updatePriceList',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<boolean | undefined>;
        } else {
          return {
            data: !!result.data,
          } as Models.Result<boolean | undefined>;
        }
      });
  };

  deletePriceList = (id: string): Promise<Models.Result<boolean>> => {
    return this._context
      .delete<boolean>({
        segmentPath: `${this.apiEndpoints.pricesList.delete}${Common.generateQueryString({ ids: id })}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'PriceRepository.deletePriceList',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<boolean>;
        } else {
          return {
            data: !!result.data,
          } as Models.Result<boolean>;
        }
      });
  };

  addPriceAssignment = (
    data: Partial<Entities.PriceAssignment>,
  ): Promise<Models.Result<Entities.PriceAssignment | undefined>> => {
    return this._context
      .post<Entities.PriceAssignment | undefined>({
        segmentPath: this.apiEndpoints.assignments.create,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'PriceRepository.addPriceAssignment',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.PriceAssignment | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.PriceAssignment | undefined>;
        }
      });
  };

  updatePriceAssignment = (data: Partial<Entities.PriceAssignment>): Promise<Models.Result<boolean | undefined>> => {
    return this._context
      .put<boolean | undefined>({
        segmentPath: this.apiEndpoints.assignments.update,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'PriceRepository.updatePriceAssignment',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<boolean | undefined>;
        } else {
          return {
            data: !!result.data,
          } as Models.Result<boolean | undefined>;
        }
      });
  };

  deletePriceAssignment = (id: string): Promise<Models.Result<boolean>> => {
    return this._context
      .delete<boolean>({
        segmentPath: `${this.apiEndpoints.assignments.delete}${Common.generateQueryString({ ids: id })}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'PriceRepository.deletePriceAssignment',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<boolean>;
        } else {
          return {
            data: !!result.data,
          } as Models.Result<boolean>;
        }
      });
  };

  getProductPriceWidget = (productId: string, catalogId: string): Promise<Models.Result<Array<Entities.Price>>> => {
    return this._context
      .get<Array<Entities.Price>>({
        segmentPath: this.apiEndpoints.pricesList.pricesWidget
          .replace(':productId', productId)
          .replace(':catalogId', catalogId),
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'PriceRepository.getProductPriceWidget',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Array<Entities.Price>>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Array<Entities.Price>>;
        }
      });
  };

  getProductPriceLists = (productId: string): Promise<Models.Result<Array<Entities.PriceList>>> => {
    return this._context
      .get<Array<Entities.PriceList>>({
        segmentPath: this.apiEndpoints.pricesList.productPriceLists.replace(':id', productId),
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'PriceRepository.getProductPriceLists',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Array<Entities.PriceList>>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Array<Entities.PriceList>>;
        }
      });
  };

  addProductPriceLists = (
    data: Partial<Entities.ProductPrice>,
    productId: string,
  ): Promise<Models.Result<Entities.ProductPrice | undefined>> => {
    return this._context
      .put<Entities.ProductPrice | undefined>({
        segmentPath: this.apiEndpoints.pricesList.createProductPrice.replace(':id', productId),
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'PriceRepository.addProductPriceLists',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.ProductPrice | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.ProductPrice | undefined>;
        }
      });
  };

  updateProductPriceLists = (
    data: Partial<Entities.ProductPrice>,
    productId: string,
  ): Promise<Models.Result<Entities.ProductPrice | undefined>> => {
    return this._context
      .put<boolean | undefined>({
        segmentPath: this.apiEndpoints.pricesList.createProductPrice.replace(':id', productId),
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'PriceRepository.updateProductPriceLists',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.ProductPrice | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.ProductPrice | undefined>;
        }
      });
  };

  deleteProductPriceLists = (id: string): Promise<Models.Result<boolean>> => {
    return this._context
      .delete<boolean>({
        segmentPath: `${this.apiEndpoints.pricesList.deleteProductPrice}${Common.generateQueryString({ priceIds: id })}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'PriceRepository.deleteProductPriceLists',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<boolean>;
        } else {
          return {
            data: !!result.data,
          } as Models.Result<boolean>;
        }
      });
  };
  deletePriceListProducts = (id: string, priceListId: string): Promise<Models.Result<boolean>> => {
    return this._context
      .delete<boolean>({
        segmentPath: `${this.apiEndpoints.pricesList.deletePriceListProduct.replace(':id', priceListId)}${Common.generateQueryString({ productIds: id })}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'PriceRepository.deletePriceListProducts',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<boolean>;
        } else {
          return {
            data: !!result.data,
          } as Models.Result<boolean>;
        }
      });
  };

  getPriceAssignment = (id: string): Promise<Models.Result<Entities.PriceAssignment | undefined>> => {
    return this._context
      .get<Entities.PriceAssignment | undefined>({
        segmentPath: this.apiEndpoints.assignments.details.replace(':id', id),
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'PriceRepository.getPriceAssignment',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.PriceAssignment | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.PriceAssignment | undefined>;
        }
      });
  };
  getPriceList = (id: string): Promise<Models.Result<Entities.PriceList | undefined>> => {
    return this._context
      .get<Entities.PriceAssignment | undefined>({
        segmentPath: this.apiEndpoints.pricesList.details.replace(':id', id),
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'PriceRepository.getPriceList',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.PriceList | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.PriceList | undefined>;
        }
      });
  };

  newPriceAssignment = (): Promise<Models.Result<Entities.PriceAssignment | undefined>> => {
    return this._context
      .get<Entities.PriceAssignment | undefined>({
        segmentPath: this.apiEndpoints.assignments.new,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'PriceRepository.newPriceAssignment',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.PriceAssignment | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.PriceAssignment | undefined>;
        }
      });
  };
}
