import { IPaymentHandler } from "../types";
import { QNB, Paymob } from "../gateway-handlers";

const usePaymentPage = (): {
  pay: (paymentMethod: string, initialConfiguration: any) => void | undefined;
} => {
  return {
    pay: (
      paymentMethod: string,
      initialConfiguration: any
    ): void | undefined => {
      const handlers = new Map<string, IPaymentHandler>([
        ["QnbMethod", QNB],
        ["PaymobMethod", Paymob],
      ]);
      return handlers.get(paymentMethod)?.pay(initialConfiguration);
    },
  };
};
export default usePaymentPage;
