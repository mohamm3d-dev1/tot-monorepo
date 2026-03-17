import { optionsRegistry } from './options-registry';
import { IPaymentOptionProps } from './types';

export const PaymentMethod = (props: IPaymentOptionProps) => {
  return optionsRegistry(props);
};
