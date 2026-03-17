import { IRepositories } from "../../g-domain";
import { PaymentMethodCodes } from "../common";
import { ConfirmPaymentResponseType } from "../models";

import { IBaseService } from "./BaseService";
import { Result } from "./Result";

export abstract class IPaymentService extends IBaseService<IRepositories.IPaymentGatewaysRepository> {
  _gateway: IRepositories.IPaymentGatewayRepository | undefined = undefined;

  abstract hasGateway(paymentMethodCode: string): Promise<Result<boolean>>;

  abstract loadConfiguration(
    paymentMethodCode: PaymentMethodCodes,
    params: any
  ): Promise<Result<any>>;

  abstract confirmPayment(
    paymentMethodCode: PaymentMethodCodes,
    params: any
  ): Promise<Result<ConfirmPaymentResponseType>>;
}
