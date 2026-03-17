import { Actions } from '@tot/core';
import {
  BaseManagerProps,
  FactoryConfiguration,
  SafeActionCallbacks,
  SafeActionCallbackRegistry,
} from '../../../../shared';
import { AuthComponentsRegistry } from '../../templates/authUIRegistry';

// ----------------------------------------------
// Base props shared across all auth variants
// ----------------------------------------------
export interface AuthUIProps {
  login: (
    params: TLogin,
    callbacks?: SafeActionCallbacks<unknown, unknown> | undefined,
  ) => Promise<void>;
  signup: (
    params: TSignup,
    callbacks?: SafeActionCallbacks<unknown, unknown> | undefined,
  ) => Promise<void>;
  getCurrentUser: (
    params: TGetUser,
    callbacks?: SafeActionCallbacks<unknown, unknown>,
  ) => Promise<void>;
  checkEmailUniqueness: (
    params: TCheckEmailUniqueness,
    callbacks?: SafeActionCallbacks<unknown, unknown>,
  ) => Promise<void>;
  changeAuthPassword: (
    params: TChangePassword,
    callbacks?: SafeActionCallbacks<unknown, unknown>,
  ) => Promise<void>;

  locale: string;
  isLoading: boolean;
}

// ----------------------------------------------
// Combine with specific component props
// ----------------------------------------------
export type AuthComponentProps<T extends object = object> = AuthUIProps & T;

// ----------------------------------------------
// Create type-safe configuration definition
// ----------------------------------------------
export type AuthFactoryConfiguration = FactoryConfiguration<
  keyof AuthComponentsRegistry,
  AuthComponentsRegistry,
  AuthUIProps
>;

// ----------------------------------------------
// Define the factory props (for <AuthFactory />)
// ----------------------------------------------
export interface AuthFactoryProps {
  config: AuthFactoryConfiguration;
}

// ----------------------------------------------
// Define the manager props (for <AuthManager />)
// ----------------------------------------------
export type AuthManagerProps = BaseManagerProps<AuthComponentsRegistry, AuthUIProps> & {
  locale: string;
};

export type AuthSafeActionCallbacks<R = unknown, E = unknown> = SafeActionCallbackRegistry<R, E> & {
  login: SafeActionCallbacks<R, E>;
  signup: SafeActionCallbacks<R, E>;
  getUser: SafeActionCallbacks<R, E>;
  checkEmailUniqueness: SafeActionCallbacks<R, E>;
  changedPassword: SafeActionCallbacks<R, E>;
};

export type TLogin = Parameters<typeof Actions.graph.account.login>[0];

export type TSignup = Parameters<typeof Actions.graph.account.signUp>[0];

export type TGetUser = Parameters<typeof Actions.graph.account.getCurrentUser>[0];

export type TCheckEmailUniqueness = Parameters<
  typeof Actions.graph.account.checkEmailUniqueness
>[0];

export type TChangePassword = Parameters<typeof Actions.graph.account.changePassword>[0];

export type TChangePasswordSubmit = {
  values: any;
  formikHelpers: any;
  changePassword: (
    params: TChangePassword,
    callbacks: SafeActionCallbacks<unknown, unknown> | undefined,
  ) => Promise<void>;
  handleChange: () => void;
};
