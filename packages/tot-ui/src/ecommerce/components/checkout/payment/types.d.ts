import { GDTO } from '@tot/core';
import { ICommonProps } from '../common';

export interface IPaymentOptionItemProps extends ICommonProps {
  cart: GDTO.ICartDTO;
  className?: string;
  subTitle?: string;
  paymentMethods?: any[];
  title?: string;
  titleClassName?: string;
  labelClassName?: string;
}

export interface IPaymentOptionProps extends IPaymentOptionItemProps {
  option: string;
}
