import { Actions, GDTO } from '@tot/core';

import { SafeActionCallbackRegistry, SafeActionCallbacks } from '../../../../shared';
export type PaymentSafeActionCallbacks<R = unknown, E = unknown> = SafeActionCallbackRegistry<
  R,
  E
> & {
  loadPaymentConfig: SafeActionCallbacks<R, E>;
  isPaymentHasGateway: SafeActionCallbacks<R, E>;
};

export interface PaymentUIProps {}

// ----------------------------------------------
// Combine with specific component props
// ----------------------------------------------
export type PaymentComponentProps<T extends object = object> = PaymentUIProps & T;

// ----------------------------------------------
// Create type-safe configuration definition
// ----------------------------------------------

// ----------------------------------------------
// Define the factory props (for <CategoryFactory />)
// ----------------------------------------------

// ----------------------------------------------
// Define the manager props (for <CategoryManager />)
// ----------------------------------------------

export type TLoadPaymentConfigParams = Parameters<
  typeof Actions.graph.payment.loadConfiguration
>[0];

export type TIsPaymentHasGateway = Parameters<
  typeof Actions.graph.payment.isPaymentMethodHasGateway
>[0];

export type IPaymentHandler = {
  pay: (initialConfiguration: any) => void;
};
