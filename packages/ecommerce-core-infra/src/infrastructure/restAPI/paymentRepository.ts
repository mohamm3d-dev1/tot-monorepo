import { IRepositories, Models, Entities, Common } from '../../domain';
export class PaymentRepository extends IRepositories.IEntityBaseRepository implements IRepositories.IPaymentRepository {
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

  getPaymentMethods = (): Promise<Models.Result<Array<Entities.PaymentMethod>>> => {
    return this._context
      .get<Array<Entities.PaymentMethod>>({
        segmentPath: this.apiEndpoints.payment.list,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'PaymentRepository.getPaymentMethods',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Array<Entities.PaymentMethod>>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Array<Entities.PaymentMethod>>;
        }
      });
  };
  searchNativePaymentMethods = (
    filter: Models.SearchNativePaymentFilterInputs,
  ): Promise<Models.Result<Entities.SearchableEntity<Array<Entities.PaymentMethod>>>> => {
    return this._context
      .get<Entities.SearchableEntity<Array<Entities.PaymentMethod>>>({
        segmentPath: `${this.apiEndpoints.payment.nativeList}${Common.generateQueryString({ ...filter })}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'PaymentRepository.searchNativePaymentMethods',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.SearchableEntity<Array<Entities.PaymentMethod>>>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.SearchableEntity<Array<Entities.PaymentMethod>>>;
        }
      });
  };
  createNativePaymentMethods = (data: Partial<Entities.PaymentMethod>): Promise<Models.Result<boolean>> => {
    return this._context
      .post<any>({
        segmentPath: this.apiEndpoints.payment.createNativePayment,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'PaymentRepository.createNativePaymentMethods',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<boolean>;
        } else {
          return {
            data: result.status === 200,
          } as Models.Result<boolean>;
        }
      });
  };
  updateNativePaymentMethods = (data: Partial<Entities.PaymentMethod>): Promise<Models.Result<boolean>> => {
    return this._context
      .post<any>({
        segmentPath: this.apiEndpoints.payment.updateNativePayment,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'PaymentRepository.updateNativePaymentMethods',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<boolean>;
        } else {
          return {
            data: result.status === 200,
          } as Models.Result<boolean>;
        }
      });
  };
  deleteNativePaymentMethods = (id: string): Promise<Models.Result<boolean>> => {
    return this._context
      .delete<boolean>({
        segmentPath: `${this.apiEndpoints.payment.deleteNativePayment}${Common.generateQueryString({ ids: id })}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'PaymentRepository.deleteNativePaymentMethods',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<boolean>;
        } else {
          return {
            data: result.status === 200,
          } as Models.Result<boolean>;
        }
      });
  };
}
