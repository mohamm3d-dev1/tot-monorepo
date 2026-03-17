'use client';

import { useCallback } from 'react';

import { useCallbackRegistry } from '../../../../shared/hooks';
import { useOrderSafeActions } from './useOrderSafeActions';
import {
  OrderSafeActionCallbacks,
  TUpdateOrderSourceParams,
  TUpdateOrderStatusParams,
} from '../types';

export const useOrder = () => {
  const { callbacksRef, registerCallbacks } = useCallbackRegistry<OrderSafeActionCallbacks>();

  const { updateOrderDPSource, isLoading, updateOrderStatus } = useOrderSafeActions({
    callbacksRef,
  });

  const updateOrderSource = useCallback(
    async (
      params: TUpdateOrderSourceParams,
      callbacks?: OrderSafeActionCallbacks['updateOrderSourceCb'],
    ) => {
      const originalOnSuccess = callbacks?.onSuccess;
      if (callbacks) {
        registerCallbacks('updateOrderSourceCb', {
          ...callbacks,
          onSuccess: undefined,
        });
      }

      const result = await updateOrderDPSource(params);
      if (result?.data?.data) {
        originalOnSuccess?.(result.data.data);
      }
      return result;
    },
    [updateOrderDPSource, registerCallbacks],
  );

  const updateOrderStatusAction = useCallback(
    async (
      params: TUpdateOrderStatusParams,
      callbacks?: OrderSafeActionCallbacks['updateOrderStatusCb'],
    ) => {
      const originalOnSuccess = callbacks?.onSuccess;
      if (callbacks) {
        registerCallbacks('updateOrderStatusCb', {
          ...callbacks,
          onSuccess: undefined,
        });
      }

      const result = await updateOrderStatus(params);
      if (result?.data?.data) {
        originalOnSuccess?.(result.data.data);
      }
      return result;
    },
    [updateOrderStatus, registerCallbacks],
  );

  return {
    updateOrderSource,
    updateOrderStatus: updateOrderStatusAction,
    isLoading,
  };
};
