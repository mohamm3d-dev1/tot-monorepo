import { Actions, GDTO } from '@tot/core';

import {
  BaseManagerProps,
  FactoryConfiguration,
  SafeActionCallbackRegistry,
  SafeActionCallbacks,
} from '../../../../shared';
import { AccountComponentsRegistry } from '../../templates';
export type AccountSafeActionCallbacks<R = unknown, E = unknown> = SafeActionCallbackRegistry<
  R,
  E
> & {
  updateInfo: SafeActionCallbacks<GDTO.IContactDTO, E>;
};

export interface AccountUIProps {
  updateProfileInfo: (
    params: TUpdateAccount,
    callbacks?: SafeActionCallbacks<unknown, unknown> | undefined,
  ) => Promise<any>;
  isLoading: boolean;
  locale: string;
}

// ----------------------------------------------
// Combine with specific component props
// ----------------------------------------------
export type AccountComponentProps<T extends object = object> = AccountUIProps & T;

// ----------------------------------------------
// Create type-safe configuration definition
// ----------------------------------------------
export type AccountFactoryConfiguration = FactoryConfiguration<
  keyof AccountComponentsRegistry,
  AccountComponentsRegistry,
  AccountUIProps
>;

// ----------------------------------------------
// Define the factory props (for <CategoryFactory />)
// ----------------------------------------------
export interface AccountFactoryProps {
  config: AccountFactoryConfiguration;
}

// ----------------------------------------------
// Define the manager props (for <CategoryManager />)
// ----------------------------------------------
export type AccountManagerProps = BaseManagerProps<AccountComponentsRegistry, AccountUIProps> & {
  locale: string;
};

export type TUpdateAccount = Parameters<typeof Actions.graph.account.updateContact>[0];
