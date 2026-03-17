import { IPaymentHandler } from "../types";

export const Paymob: IPaymentHandler = {
  pay: (initialConfiguration: any) => {
    if (!initialConfiguration.url) return undefined;
    else window.open(initialConfiguration.url, "_self");
  },
};
