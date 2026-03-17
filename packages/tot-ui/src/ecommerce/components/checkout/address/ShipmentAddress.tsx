import { IAddressOptionProps } from './types';
import { optionsRegistry } from './options-registry';

export const ShipmentAddress = (props: IAddressOptionProps) => {
  return optionsRegistry(props);
};
