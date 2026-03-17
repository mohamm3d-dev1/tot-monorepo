'use client';
import { Actions } from '@tot/core';

import { useSafeAction } from '../../../../shared/hooks';
import { OrderSafeActionCallbacks } from '../types';

interface IProps {
  callbacksRef: React.RefObject<OrderSafeActionCallbacks>;
}

export const useOrderSafeActions = ({ callbacksRef }: IProps) => {
  const { executeAsync: updateOrderDPSource, isPending: isUpdating } = useSafeAction(
    Actions.graph.order.updateOrderSource,
    {
      onSuccess: (result) => {
        callbacksRef?.current?.updateOrderSourceCb?.onSuccess?.(result?.data?.data);
      },
      onError: (error) => {
        if (error?.error?.serverError) {
          callbacksRef.current.updateOrderSourceCb.onServerError?.(error?.error?.serverError);
        } else if (error?.error?.validationErrors) {
          callbacksRef.current.updateOrderSourceCb.onValidationError?.(
            error?.error?.validationErrors,
          );
        }
      },
      onExecute: () => {
        callbacksRef.current.updateOrderSourceCb.onExecute?.();
      },
      onSettled: () => {
        callbacksRef.current.updateOrderSourceCb.onSettled?.();
      },
    },
  );

  const { executeAsync: updateOrderStatus, isPending: isUpdatingStatus } = useSafeAction(
    Actions.graph.order.updateOrderStatus,
    {
      onSuccess: (result) => {
        callbacksRef?.current?.updateOrderStatusCb?.onSuccess?.(result?.data?.data);
      },
      onError: (error) => {
        if (error?.error?.serverError) {
          callbacksRef?.current?.updateOrderStatusCb?.onServerError?.(error?.error?.serverError);
        } else if (error?.error?.validationErrors) {
          callbacksRef?.current?.updateOrderStatusCb?.onValidationError?.(
            error?.error?.validationErrors,
          );
        }
      },
      onExecute: () => {
        callbacksRef?.current?.updateOrderStatusCb?.onExecute?.();
      },
      onSettled: () => {
        callbacksRef?.current?.updateOrderStatusCb?.onSettled?.();
      },
    },
  );

  return {
    // Order actions
    updateOrderDPSource,
    updateOrderStatus,
    // Loading states
    isLoading: isUpdating,
  };
};
