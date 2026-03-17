'use client';
import { Actions, GDTO } from '@tot/core';

import { useSafeAction } from '../../../../shared/hooks';
import { CartSafeActionCallbacks } from '../types/types';

interface IProps {
  callbacksRef: React.RefObject<CartSafeActionCallbacks>;
}

export const useCartSafeActions = ({ callbacksRef }: IProps) => {
  // one isLoading check with example POC
  const { executeAsync: fetchCart, isPending: isFetching } = useSafeAction(
    Actions.graph.cart.getOrCreateDefaultCart,
    {
      onSuccess: (result) => {
        callbacksRef.current.refreshCart.onSuccess?.(result?.data?.data);
      },
      onError: (error) => {
        if (error?.error?.serverError) {
          callbacksRef.current.refreshCart.onServerError?.(error?.error?.serverError);
        } else if (error?.error?.validationErrors) {
          callbacksRef.current.refreshCart.onValidationError?.(error?.error?.validationErrors);
        }
      },
      onExecute: () => {
        callbacksRef.current.refreshCart.onExecute?.();
      },
      onSettled: () => {
        callbacksRef.current.refreshCart.onSettled?.();
      },
    },
  );
  const { executeAsync: updateDeliveryDate, isPending: isUpdatingDP } = useSafeAction(
    Actions.graph.cart.updateCartDeliveryDate,
    {
      onSuccess: (result) => {
        callbacksRef.current.updateDeliveryDateCart.onSuccess?.(
          result?.data?.data as Partial<GDTO.ICartDTO>,
        );
      },
      onError: (error) => {
        if (error?.error?.serverError) {
          callbacksRef.current.updateDeliveryDateCart.onServerError?.(error?.error?.serverError);
        } else if (error?.error?.validationErrors) {
          callbacksRef.current.updateDeliveryDateCart.onValidationError?.(
            error?.error?.validationErrors,
          );
        }
      },
      onExecute: () => {
        callbacksRef.current.updateDeliveryDateCart.onExecute?.();
      },
      onSettled: () => {
        callbacksRef.current.updateDeliveryDateCart.onSettled?.();
      },
    },
  );

  const { executeAsync: addItemToCart, isPending: isAdding } = useSafeAction(
    Actions.graph.cart.addProductToCart,
    {
      onSuccess: (result) => {
        callbacksRef.current.addItem.onSuccess?.(result?.data?.data as GDTO.ICartDTO);
      },
      onError: (error) => {
        if (error?.error?.serverError) {
          callbacksRef.current.addItem.onServerError?.(error?.error?.serverError);
        } else if (error?.error?.validationErrors) {
          callbacksRef.current.addItem.onValidationError?.(error?.error?.validationErrors);
        }
      },
      onExecute: () => {
        callbacksRef.current.addItem.onExecute?.();
      },
      onSettled: () => {
        callbacksRef.current.addItem.onSettled?.();
      },
    },
  );

  // change quantity
  const { executeAsync: updateItemQuantityInCart, isPending: isUpdating } = useSafeAction(
    Actions.graph.cart.changeProductQuantityInCart,
    {
      onSuccess: (result) => {
        callbacksRef.current.updateItemQuantity.onSuccess?.(result?.data?.data as GDTO.ICartDTO);
      },
      onError: (error) => {
        if (error?.error?.serverError) {
          callbacksRef.current.updateItemQuantity.onServerError?.(error?.error?.serverError);
        } else if (error?.error?.validationErrors) {
          callbacksRef.current.updateItemQuantity.onValidationError?.(
            error?.error?.validationErrors,
          );
        }
      },
      onExecute: () => {
        callbacksRef.current.updateItemQuantity.onExecute?.();
      },
      onSettled: () => {
        callbacksRef.current.updateItemQuantity.onSettled?.();
      },
    },
  );

  const { executeAsync: removeFromCart, isPending: isRemoving } = useSafeAction(
    Actions.graph.cart.removeCartItem,
    {
      onSuccess: (result) => {
        callbacksRef.current.removeItem.onSuccess?.(result?.data?.data as GDTO.ICartDTO);
      },
      onError: (error) => {
        if (error?.error?.serverError) {
          callbacksRef.current.removeItem.onServerError?.(error?.error?.serverError);
        } else if (error?.error?.validationErrors) {
          callbacksRef.current.removeItem.onValidationError?.(error?.error?.validationErrors);
        }
      },
      onExecute: () => {
        callbacksRef.current.removeItem.onExecute?.();
      },
      onSettled: () => {
        callbacksRef.current.removeItem.onSettled?.();
      },
    },
  );

  const { executeAsync: clearAllFromCart, isPending: isClearing } = useSafeAction(
    Actions.graph.cart.clearCart,
    {
      onSuccess: (result) => {
        callbacksRef.current.clearCart.onSuccess?.(result);
      },
      onError: (error) => {
        if (error?.error?.serverError) {
          callbacksRef.current.clearCart.onServerError?.(error?.error?.serverError);
        } else if (error?.error?.validationErrors) {
          callbacksRef.current.clearCart.onValidationError?.(error?.error?.validationErrors);
        }
      },
      onExecute: () => {
        callbacksRef.current.clearCart.onExecute?.();
      },
      onSettled: () => {
        callbacksRef.current.clearCart.onSettled?.();
      },
    },
  );

  const { executeAsync: refreshDefaultCartWithUserIdAndInventoryAction, isPending: isRefreshing } =
    useSafeAction(Actions.graph.cart.refreshDefaultCartWithUserIdAndInventory, {
      onSuccess: (result) => {
        callbacksRef.current.refreshDefaultCartWithUserIdAndInventory?.onSuccess?.(result);
      },
      onError: (error) => {
        if (error?.error?.serverError) {
          callbacksRef.current.refreshDefaultCartWithUserIdAndInventory?.onServerError?.(
            error?.error?.serverError,
          );
        } else if (error?.error?.validationErrors) {
          callbacksRef.current.refreshDefaultCartWithUserIdAndInventory?.onValidationError?.(
            error?.error?.validationErrors,
          );
        }
      },
      onExecute: () => {
        callbacksRef.current.refreshDefaultCartWithUserIdAndInventory?.onExecute?.();
      },
      onSettled: () => {
        callbacksRef.current.refreshDefaultCartWithUserIdAndInventory?.onSettled?.();
      },
    });

  const { executeAsync: addOrUpdateCartShipment, isPending: isChangingShipment } = useSafeAction(
    Actions.graph.cart?.addOrUpdateDefaultCartShipment,
    {
      onSuccess: (result) => {
        callbacksRef.current.createOrUpdateCartShipment?.onSuccess?.(result);
      },
      onError: (error) => {
        if (error?.error?.serverError) {
          callbacksRef.current.createOrUpdateCartShipment?.onServerError?.(
            error?.error?.serverError,
          );
        } else if (error?.error?.validationErrors) {
          callbacksRef.current.createOrUpdateCartShipment?.onValidationError?.(
            error?.error?.validationErrors,
          );
        }
      },
      onExecute: () => {
        callbacksRef.current.createOrUpdateCartShipment?.onExecute?.();
      },
      onSettled: () => {
        callbacksRef.current.createOrUpdateCartShipment?.onSettled?.();
      },
    },
  );

  const { executeAsync: addOrUpdateCartPayment, isPending: isChangingPayment } = useSafeAction(
    Actions.graph.cart.addOrUpdateCartPayment,
    {
      onSuccess: (result) => {
        callbacksRef.current.createOrUpdateCartPayment?.onSuccess?.(result);
      },
      onError: (error) => {
        if (error?.error?.serverError) {
          callbacksRef.current.createOrUpdateCartPayment?.onServerError?.(
            error?.error?.serverError,
          );
        } else if (error?.error?.validationErrors) {
          callbacksRef.current.createOrUpdateCartPayment?.onValidationError?.(
            error?.error?.validationErrors,
          );
        }
      },
      onExecute: () => {
        callbacksRef.current.createOrUpdateCartPayment?.onExecute?.();
      },
      onSettled: () => {
        callbacksRef.current.createOrUpdateCartPayment?.onSettled?.();
      },
    },
  );

  const { executeAsync: createOrderCart, isPending: isCreatingOrder } = useSafeAction(
    Actions.graph.cart.createOrderFromCart,
    {
      onSuccess: (result) => {
        callbacksRef.current.addOrderFromCart?.onSuccess?.(result?.data?.data as GDTO.IInvoiceDTO);
      },
      onError: (error) => {
        if (error?.error?.serverError) {
          callbacksRef.current.addOrderFromCart?.onServerError?.(error?.error?.serverError);
        } else if (error?.error?.validationErrors) {
          callbacksRef.current.addOrderFromCart?.onValidationError?.(
            error?.error?.validationErrors,
          );
        }
      },
      onExecute: () => {
        callbacksRef.current.addOrderFromCart?.onExecute?.();
      },
      onSettled: () => {
        callbacksRef.current.addOrderFromCart?.onSettled?.();
      },
    },
  );

  const { executeAsync: checkCheckout, isPending: isChecking } = useSafeAction(
    Actions.graph.cart.checkout,
    {
      onSuccess: (result) => {
        callbacksRef.current.checkoutData?.onSuccess?.(result);
      },
      onError: (error) => {
        if (error?.error?.serverError) {
          callbacksRef.current.checkoutData?.onServerError?.(error?.error?.serverError);
        } else if (error?.error?.validationErrors) {
          callbacksRef.current.checkoutData?.onValidationError?.(error?.error?.validationErrors);
        }
      },
      onExecute: () => {
        callbacksRef.current.checkoutData?.onExecute?.();
      },
      onSettled: () => {
        callbacksRef.current.checkoutData?.onSettled?.();
      },
    },
  );

  return {
    // Cart actions
    fetchCart,
    removeFromCart,
    addItemToCart,
    updateItemQuantityInCart,
    addOrUpdateCartShipment,
    updateDeliveryDate,
    createOrderCart,
    refreshDefaultCartWithUserIdAndInventoryAction,
    addOrUpdateCartPayment,
    clearAllFromCart,
    checkCheckout,
    // Loading states
    isLoading:
      isFetching ||
      isRemoving ||
      isAdding ||
      isUpdating ||
      isUpdatingDP ||
      isRefreshing ||
      isClearing ||
      isChangingShipment ||
      isChangingPayment ||
      isCreatingOrder ||
      isChecking,
  };
};
