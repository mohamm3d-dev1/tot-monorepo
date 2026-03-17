import { IRepositories, Models } from "../../../../../g-domain";
import { ConfirmPaymentResponseType } from "../../../common/utils";
export class Paymob extends IRepositories.IPaymentGatewayRepository {
  getInstance = (client: IRepositories.IClient) => {
    this._client = client;
    return this;
  };

  loadConfiguration = async (params: any): Promise<Models.Result<any>> => {
    const _doesClientExist = await this.checkClientSetup<any>(
      "Paymob.loadConfiguration"
    );
    if (!_doesClientExist.data) return _doesClientExist;

    const { orderId, redirectUrl } = params;
    if (!orderId)
      return new Promise<Models.Result<any>>((resolve) =>
        resolve({
          error: {
            code: "Paymob.loadConfiguration",
            message: "Order Id is required",
          },
        } as Models.Result<any>)
      );
    else if (!redirectUrl)
      return new Promise<Models.Result<any>>((resolve) =>
        resolve({
          error: {
            code: "Paymob.loadConfiguration",
            message: "redirectUrl is required",
          },
        } as Models.Result<any>)
      );
    else
      return this._client!.post<any>({
        segmentPath: `api/payments/paymob/registerPayment`,
        data: {
          orderId,
          redirectUrl,
        },
      }).then((result) => {
        if (result.error) {
          return {
            error: {
              code: "Paymob.loadConfiguration",
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<any>;
        } else {
          return {
            data: {
              url: result.data,
            },
          } as Models.Result<any>;
        }
      });
  };

  confirmPayment = async (
    params: any
  ): Promise<Models.Result<ConfirmPaymentResponseType>> => {
    const _doesClientExist =
      await this.checkClientSetup<ConfirmPaymentResponseType>(
        "Paymob.confirmPayment"
      );
    if (!_doesClientExist.data) return _doesClientExist;

    const { query } = params;
    if (!query)
      return new Promise<Models.Result<ConfirmPaymentResponseType>>((resolve) =>
        resolve({
          error: {
            code: "Paymob.confirmPayment",
            message: "query is required",
          },
        } as Models.Result<ConfirmPaymentResponseType>)
      );
    else
      return this._client!.post<ConfirmPaymentResponseType>({
        segmentPath: `api/payments/paymob/postPayment`,
        data: { paymobOrderId: query?.id },
      }).then((result) => {
        if (result.error) {
          return {
            error: {
              code: "Paymob.confirmPayment",
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<ConfirmPaymentResponseType>;
        } else {
          return {
            data: {
              status: result.data.status,
              data: result.data,
            },
          } as Models.Result<ConfirmPaymentResponseType>;
        }
      });
  };
}
