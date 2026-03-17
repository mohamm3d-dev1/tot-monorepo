'use client';

import { useCallback } from 'react';

import { useAppStore } from '@tot/ui';
import { useCallbackRegistry } from '../../../../shared/hooks';

import { useCartSafeActions } from './useCartSafeActions';
import {
  CartSafeActionCallbacks,
  TAddProductToCart,
  TChangeDefaultCart,
  TChangeItemQuantityCart,
  TCheckoutParams,
  TClearCartParams,
  TCreateOrderParams,
  TCreateOrUpdatePaymentParams,
  TCreateOrUpdateShipmentParams,
  TDPCart,
} from '../types/types';

export const useCart = () => {
  const { cart, changeDefaultCart } = useAppStore((state) => ({
    cart: state.cart.default,
    changeDefaultCart: state.cart.changeDefaultCart,
  }));
  const { callbacksRef, registerCallbacks } = useCallbackRegistry<CartSafeActionCallbacks>();

  const {
    fetchCart,
    removeFromCart,
    updateDeliveryDate,
    addItemToCart,
    updateItemQuantityInCart,
    isLoading,
    addOrUpdateCartShipment,
    addOrUpdateCartPayment,
    clearAllFromCart,
    refreshDefaultCartWithUserIdAndInventoryAction,
    createOrderCart,
    checkCheckout,
  } = useCartSafeActions({
    callbacksRef,
  });
  const addToCart = useCallback(
    async (params: TAddProductToCart, callbacks?: CartSafeActionCallbacks['addItem']) => {
      const originalOnSuccess = callbacks?.onSuccess;
      if (callbacks) {
        registerCallbacks('addItem', {
          ...callbacks,
          onSuccess: undefined,
        });
      }

      const result = await addItemToCart({
        ...params,
        type: params.type || 'withLineItems',
      });
      if (result?.data?.data) {
        originalOnSuccess?.(result?.data?.data);
        changeDefaultCart(result.data.data);
      }
    },
    [addItemToCart, registerCallbacks, changeDefaultCart],
  );
  const getCart = useCallback(
    async (callbacks?: CartSafeActionCallbacks['refreshCart']) => {
      const originalOnSuccess = callbacks?.onSuccess;
      if (callbacks) {
        registerCallbacks('refreshCart', {
          ...callbacks,
          onSuccess: undefined,
        });
      }

      const result = await fetchCart({});
      if (result?.data?.data) {
        originalOnSuccess?.(result?.data?.data);
        changeDefaultCart(result.data.data);
      }
    },
    [registerCallbacks, fetchCart, changeDefaultCart],
  );
  const updateDeliveryDateCartAction = useCallback(
    async (params: TDPCart, callbacks?: CartSafeActionCallbacks['updateDeliveryDateCart']) => {
      const originalOnSuccess = callbacks?.onSuccess;
      if (callbacks) {
        registerCallbacks('updateDeliveryDateCart', {
          ...callbacks,
          onSuccess: undefined,
        });
      }
      const result = await updateDeliveryDate(params);

      if (result?.data?.data) {
        originalOnSuccess?.(result?.data?.data);
      }
    },
    [registerCallbacks, updateDeliveryDate],
  );

  // update item quantity
  const updateItemQuantityInCartAction = useCallback(
    async (
      params: TChangeItemQuantityCart,
      callbacks?: CartSafeActionCallbacks['updateItemQuantity'],
    ) => {
      const originalOnSuccess = callbacks?.onSuccess;
      if (callbacks) {
        registerCallbacks('updateItemQuantity', {
          ...callbacks,
          onSuccess: undefined,
        });
      }
      if (!cart?.id) return;
      const result = await updateItemQuantityInCart({
        cartId: cart?.id || '',
        lineItemId: params.lineItemId,
        type: params.type || 'withLineItems',
        quantity: params.quantity,
      });
      if (result?.data?.data) {
        originalOnSuccess?.(result?.data?.data);
        changeDefaultCart(result.data.data);
      }
    },
    [cart?.id, registerCallbacks, updateItemQuantityInCart, changeDefaultCart],
  );

  const refreshDefaultCartWithUserIdAndInventoryData = useCallback(
    async (
      params: TChangeDefaultCart,
      callbacks?: CartSafeActionCallbacks['refreshDefaultCartWithUserIdAndInventory'],
    ) => {
      const originalOnSuccess = callbacks?.onSuccess;
      if (callbacks) {
        registerCallbacks('refreshDefaultCartWithUserIdAndInventory', {
          ...callbacks,
          onSuccess: undefined,
        });
      }
      if (!cart?.id) return;

      const result = await refreshDefaultCartWithUserIdAndInventoryAction({
        cartId: cart?.id || '',
        userId: params.userId,
        inInventory: params.inInventory,
        type: params.type || 'withLineItems',
      });
      if (result?.data?.data) {
        originalOnSuccess?.(result?.data?.data);
        changeDefaultCart(result.data.data);
      }
    },
    [
      cart?.id,
      registerCallbacks,
      refreshDefaultCartWithUserIdAndInventoryAction,
      changeDefaultCart,
    ],
  );

  /*
We need to decouple the safe actions abstraction from the store management logic:

useCartSafeActions: Pure safe actions abstraction - only handles API calls and callback lifecycle

useCart: Business logic hook - manages store updates and coordinates actions

Separation of concerns: useCartSafeActions can be used anywhere (even dashboard) without store dependencies 
removeFromCart (don't pass changeDefaultCart or change it inside) and handle on success always from hereunder action (ideas welcome)
removeItem-->
// Store update logic stays here, not in safe actions
      if (result.data) {
        updateCart(result.data.data); // Update store only in useCart
      }
*/
  const removeItemAction = useCallback(
    async (itemId: string, callbacks?: CartSafeActionCallbacks['removeItem']) => {
      const originalOnSuccess = callbacks?.onSuccess;
      if (callbacks) {
        registerCallbacks('removeItem', {
          ...callbacks,
          onSuccess: undefined,
        });
      }
      if (cart?.id && itemId) {
        const result = await removeFromCart({
          cartId: cart?.id,
          lineItemId: itemId,
          type: 'withLineItems',
        });
        if (result?.data?.data) {
          changeDefaultCart(result.data.data);
          originalOnSuccess?.(result?.data?.data);
        }
      }
    },
    [removeFromCart, registerCallbacks, cart?.id, changeDefaultCart],
  );
  const clearCartAction = useCallback(
    async (params?: TClearCartParams, callbacks?: CartSafeActionCallbacks['clearCart']) => {
      const originalOnSuccess = callbacks?.onSuccess;
      if (callbacks) {
        registerCallbacks('clearCart', {
          ...callbacks,
          onSuccess: undefined,
        });
      }
      if (cart?.id) {
        const result = await clearAllFromCart({
          cartId: cart?.id,
          ...params,
        });
        if (result?.data?.data) {
          changeDefaultCart(result.data.data);
          originalOnSuccess?.(result?.data?.data);
        }
      }
    },
    [clearAllFromCart, registerCallbacks, cart?.id, changeDefaultCart],
  );
  const createOrUpdateShipmentAction = useCallback(
    async (
      params: TCreateOrUpdateShipmentParams,
      callbacks?: CartSafeActionCallbacks['createOrUpdateCartShipment'],
    ) => {
      const originalOnSuccess = callbacks?.onSuccess;
      if (callbacks) {
        registerCallbacks('createOrUpdateCartShipment', {
          ...callbacks,
          onSuccess: undefined,
        });
      }
      if (cart?.id) {
        const result = await addOrUpdateCartShipment(params);
        if (result?.data?.data) {
          changeDefaultCart(result.data.data);
          originalOnSuccess?.(result?.data?.data);
        }
      }
    },
    [addOrUpdateCartShipment, registerCallbacks, cart?.id, changeDefaultCart],
  );
  const createOrUpdatePaymentAction = useCallback(
    async (
      params: TCreateOrUpdatePaymentParams,
      callbacks?: CartSafeActionCallbacks['createOrUpdateCartPayment'],
    ) => {
      const originalOnSuccess = callbacks?.onSuccess;
      if (callbacks) {
        registerCallbacks('createOrUpdateCartPayment', {
          ...callbacks,
          onSuccess: undefined,
        });
      }
      if (cart?.id) {
        const result = await addOrUpdateCartPayment(params);
        if (result?.data?.data) {
          changeDefaultCart(result.data.data);
          originalOnSuccess?.(result?.data?.data);
        }
      }
    },
    [addOrUpdateCartPayment, registerCallbacks, cart?.id, changeDefaultCart],
  );
  const createOrderCartAction = useCallback(
    async (params: TCreateOrderParams, callbacks?: CartSafeActionCallbacks['addOrderFromCart']) => {
      const originalOnSuccess = callbacks?.onSuccess;
      if (callbacks) {
        registerCallbacks('addOrderFromCart', {
          ...callbacks,
          onSuccess: undefined,
        });
      }
      if (cart?.id) {
        const result = await createOrderCart(params);
        if (result?.data?.data) {
          originalOnSuccess?.(result?.data?.data);
        }
      }
    },
    [createOrderCart, registerCallbacks, cart?.id],
  );

  const checkout = useCallback(
    async (params: TCheckoutParams, callbacks?: CartSafeActionCallbacks['checkoutData']) => {
      const originalOnSuccess = callbacks?.onSuccess;
      const originalServerError = callbacks?.onServerError;
      const originalValidationError = callbacks?.onValidationError;
      if (callbacks) {
        registerCallbacks('checkoutData', {
          ...callbacks,
          onSuccess: undefined,
          onServerError: undefined,
          onValidationError: undefined,
        });
      }
      if (cart?.id) {
        const result = await checkCheckout(params);
        if (result?.data?.data) {
          originalOnSuccess?.(result?.data?.data);
        }
        if (result?.data?.error) {
          originalServerError?.(result?.data?.error);
          originalValidationError?.(result?.data?.error);
        }
      }
    },
    [checkCheckout, registerCallbacks, cart?.id],
  );

  return {
    removeItemAction,
    refreshCart: getCart,
    addToCart,
    updateDeliveryDateCartAction,
    updateItemQuantityInCartAction,
    refreshDefaultCartWithUserIdAndInventoryData,
    changeDefaultCart,
    createOrderCartAction,
    createOrUpdateShipmentAction,
    clearCartAction,
    createOrUpdatePaymentAction,
    checkout,
    cart,
    isLoading,
  };
};
