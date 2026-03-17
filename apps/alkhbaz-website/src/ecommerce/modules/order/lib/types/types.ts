import { Actions } from '@tot/core';
import {
  BaseManagerProps,
  FactoryConfiguration,
  SafeActionCallbackRegistry,
  SafeActionCallbacks,
} from '../../../../shared';
import { OrderComponentsRegistry } from '../../templates';

export type OrderSafeActionCallbacks<R = unknown, E = unknown> = SafeActionCallbackRegistry<
  R,
  E
> & {
  updateOrderSourceCb: SafeActionCallbacks<R, E>;
  updateOrderStatusCb: SafeActionCallbacks<R, E>;
};

export interface OrderUIProps {
  locale: string;
  updateOrderSource: (
    params: TUpdateOrderSourceParams,
    callbacks?: SafeActionCallbacks<unknown, unknown> | undefined,
  ) => Promise<any>;
  updateOrderStatus: (
    params: TUpdateOrderStatusParams,
    callbacks?: SafeActionCallbacks<unknown, unknown> | undefined,
  ) => Promise<any>;
}

// ----------------------------------------------
// Combine with specific component props
// ----------------------------------------------
export type OrderComponentProps<T extends object = object> = OrderUIProps & T;

// ----------------------------------------------
// Create type-safe configuration definition
// ----------------------------------------------
export type OrderFactoryConfiguration = FactoryConfiguration<
  keyof OrderComponentsRegistry,
  OrderComponentsRegistry,
  OrderUIProps
>;

// ----------------------------------------------
// Define the factory props (for <OrderFactory />)
// ----------------------------------------------
export interface OrderFactoryProps {
  config: OrderFactoryConfiguration;
}

// ----------------------------------------------
// Define the manager props (for <OrderManager />)
// ----------------------------------------------
export type OrderManagerProps = BaseManagerProps<OrderComponentsRegistry, OrderUIProps> & {
  locale: string;
};

export type TGetCustomerOrdersParams = Parameters<
  typeof Actions.graph.account.getCustomerOrders
>[0];

export type TUpdateOrderSourceParams = Parameters<typeof Actions.graph.order.updateOrderSource>[0];

export type TUpdateOrderStatusParams = Parameters<typeof Actions.graph.order.updateOrderStatus>[0];
