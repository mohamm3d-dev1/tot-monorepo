import { ICallBackProps, ICommonProps } from "../common";

export interface ICheckoutBtnProps
  extends Omit<ButtonProps, "onClick" | "children">,
    ICommonProps {
  cart: GDTO.ICartDTO;
  children: ReactNode;
  userId: string;
  createPaymentCallbackUrl?: (data: any) => Promise<string>;
}

export interface IPaymentHandler {
  pay: (initialConfiguration: any) => void;
}
