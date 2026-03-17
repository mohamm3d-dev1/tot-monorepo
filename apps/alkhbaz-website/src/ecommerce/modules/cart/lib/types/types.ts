import { Actions, GDTO } from '@tot/core';

import {
  BaseManagerProps,
  FactoryConfiguration,
  SafeActionCallbacks,
  SafeActionCallbackRegistry,
} from '../../../../shared';
import { CartComponentsRegistry } from '../../templates/CartUIRegistry';

// ----------------------------------------------
// Base props shared across all cart variants
// ----------------------------------------------
export interface CartUIProps {
  cart: GDTO.ICartDTO | undefined;
  changeDefaultCart: (cart: GDTO.ICartDTO) => void;
  refreshCart: (callbacks?: SafeActionCallbacks<unknown, unknown> | undefined) => Promise<void>;
  removeItemAction: (
    itemId: string,
    callbacks?: SafeActionCallbacks<GDTO.ICartDTO, unknown> | undefined,
  ) => Promise<void>;
  addToCart: (
    params: TAddProductToCart,
    callbacks?: SafeActionCallbacks<GDTO.ICartDTO, unknown> | undefined,
  ) => Promise<void>;
  updateItemQuantityInCartAction: (
    params: TChangeItemQuantityCart,
    callbacks?: SafeActionCallbacks<GDTO.ICartDTO, unknown> | undefined,
  ) => Promise<void>;
  updateDeliveryDateCartAction: (
    params: TDPCart,
    callbacks?: SafeActionCallbacks<Partial<GDTO.ICartDTO>, unknown> | undefined,
  ) => Promise<void>;
  refreshDefaultCartWithUserIdAndInventoryData: (
    params: TChangeDefaultCart,
    callbacks?: SafeActionCallbacks<unknown, unknown> | undefined,
  ) => Promise<void>;
  clearCartAction: (
    params?: TClearCartParams,
    callbacks?: SafeActionCallbacks<unknown, unknown> | undefined,
  ) => Promise<void>;
  locale: string;
  isLoading: boolean;
}

// ----------------------------------------------
// Combine with specific component props
// ----------------------------------------------
export type CartComponentProps<T extends object = object> = CartUIProps & T;

// ----------------------------------------------
// Create type-safe configuration definition
// ----------------------------------------------
export type CartFactoryConfiguration = FactoryConfiguration<
  keyof CartComponentsRegistry,
  CartComponentsRegistry,
  CartUIProps
>;

// ----------------------------------------------
// Define the factory props (for <CartFactory />)
// ----------------------------------------------
export interface CartFactoryProps {
  config: CartFactoryConfiguration;
}

// ----------------------------------------------
// Define the manager props (for <CartManagerModule />)
// ----------------------------------------------
export type CartManagerProps = BaseManagerProps<CartComponentsRegistry, CartUIProps> & {
  locale: string;
};

export type CartSafeActionCallbacks<R = unknown, E = unknown> = SafeActionCallbackRegistry<R, E> & {
  addItem: SafeActionCallbacks<GDTO.ICartDTO, E>;
  removeItem: SafeActionCallbacks<GDTO.ICartDTO, E>;
  updateItemQuantity: SafeActionCallbacks<GDTO.ICartDTO, E>;
  refreshCart: SafeActionCallbacks<R, E>;
  updateDeliveryDateCart: SafeActionCallbacks<Partial<GDTO.ICartDTO>, E>;
  refreshDefaultCartWithUserIdAndInventory: SafeActionCallbacks<R, E>;
  clearCart: SafeActionCallbacks<R, E>;
  createOrUpdateCartShipment: SafeActionCallbacks<R, E>;
  createOrUpdateCartPayment: SafeActionCallbacks<R, E>;
  addOrderFromCart: SafeActionCallbacks<GDTO.IInvoiceDTO, E>;
  checkoutData: SafeActionCallbacks<R, E>;
};

export type TAddProductToCart = Parameters<typeof Actions.graph.cart.addProductToCart>[0];
export type TDPCart = Parameters<typeof Actions.graph.cart.updateCartDeliveryDate>[0];
export type TChangeDefaultCart = Parameters<
  typeof Actions.graph.cart.refreshDefaultCartWithUserIdAndInventory
>[0];

export type TChangeItemQuantityCart = {
  lineItemId: string;
  type: string;
  quantity: number;
};
export type TExcludeChangeItemQuantityCart = Omit<
  TChangeItemQuantityCart,
  'lineItemId' | 'quantity'
>;
export type TExcludeAddProductToCart = Omit<TAddProductToCart, 'cartId'>;

export type TExcludeAddToCartWithIcon = Omit<TAddProductToCart, 'cartId'>;

export type TResultAddItemToCart = ReturnType<typeof Actions.graph.cart.addProductToCart>;

export type TChangeDate = {
  data: GDTO.ICartDTO;
  changeDefaultCart: (cart: GDTO.ICartDTO) => void;
};

export type TCreateOrUpdateShipmentParams = Parameters<
  typeof Actions.graph.cart.addOrUpdateDefaultCartShipment
>[0];
export type TCreateOrUpdatePaymentParams = Parameters<
  typeof Actions.graph.cart.addOrUpdateCartPayment
>[0];
export type TCreateOrderParams = Parameters<typeof Actions.graph.cart.createOrderFromCart>[0];

export type TCheckoutParams = Parameters<typeof Actions.graph.cart.checkout>[0];

export type TClearCartParams = Parameters<typeof Actions.graph.cart.clearCart>[0];
