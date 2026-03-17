import { Actions } from '@tot/core';

import {
  BaseManagerProps,
  FactoryConfiguration,
  SafeActionCallbackRegistry,
  SafeActionCallbacks,
} from '../../../../shared';
import { AddressComponentsRegistry } from '../../templates';

export type AddressSafeActionCallbacks<R = unknown, E = unknown> = SafeActionCallbackRegistry<
  R,
  E
> & {
  addAddress: SafeActionCallbacks<R, E>;
  editAddress: SafeActionCallbacks<R, E>;
  removeAddress: SafeActionCallbacks<R, E>;
};

export interface AddressUIProps {
  addMyAddress: (
    params: TAddAddress,
    callbacks?: SafeActionCallbacks<unknown, unknown> | undefined,
  ) => Promise<any>;
  updateMyAddress: (
    params: TUpdateAddress,
    callbacks?: SafeActionCallbacks<unknown, unknown> | undefined,
  ) => Promise<any>;
  deleteMyAddress: (
    params: TDeleteAddress,
    callbacks?: SafeActionCallbacks<unknown, unknown> | undefined,
  ) => Promise<any>;
  isLoading: boolean;
  locale: string;
}

// ----------------------------------------------
// Combine with specific component props
// ----------------------------------------------
export type AddressComponentProps<T extends object = object> = AddressUIProps & T;

// ----------------------------------------------
// Create type-safe configuration definition
// ----------------------------------------------
export type AddressFactoryConfiguration = FactoryConfiguration<
  keyof AddressComponentsRegistry,
  AddressComponentsRegistry,
  AddressUIProps
>;

// ----------------------------------------------
// Define the factory props (for <AddressFactory />)
// ----------------------------------------------
export interface AddressFactoryProps {
  config: AddressFactoryConfiguration;
}

// ----------------------------------------------
// Define the manager props (for <AddressManager />)
// ----------------------------------------------
export type AddressManagerProps = BaseManagerProps<AddressComponentsRegistry, AddressUIProps> & {
  locale: string;
};

export type TAddAddress = Parameters<typeof Actions.graph.account.addMyAddress>[0];
export type TUpdateAddress = Parameters<typeof Actions.graph.account.updateMyAddress>[0];
export type TDeleteAddress = Parameters<typeof Actions.graph.account.deleteMyAddress>[0];
export type TGetAddress = Parameters<typeof Actions.graph.account.getMyAddresses>[0];
