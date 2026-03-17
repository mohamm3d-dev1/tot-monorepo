import { QNB } from "./QNB";
import { Paymob } from "./paymob";

export const PaymentGatewaysMap = new Map([
  ["QnbMethod", new QNB()],
  ["PaymobMethod", new Paymob()],
]);
