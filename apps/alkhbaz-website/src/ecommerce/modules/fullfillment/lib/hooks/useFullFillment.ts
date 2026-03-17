'use client';

import { useCallback } from 'react';

import { useCallbackRegistry } from '../../../../shared/hooks';
import { FullFillmentCenterSafeActionCallbacks, TGetFulfillmentCenters } from '../types';
import { useFulfillmentCentersSafeActions } from './useFullFillmentSafeAction';

export const useFulFillmentCenters = () => {
  const { callbacksRef, registerCallbacks } =
    useCallbackRegistry<FullFillmentCenterSafeActionCallbacks>();

  const { getFulfillmentCenters, isLoading } = useFulfillmentCentersSafeActions({
    callbacksRef,
  });

  const getAllFulFillmentCenters = useCallback(
    async (
      params: TGetFulfillmentCenters,
      callbacks?: FullFillmentCenterSafeActionCallbacks['getFullFillmentCenter'],
    ) => {
      const originalOnSuccess = callbacks?.onSuccess;
      if (callbacks) {
        registerCallbacks('getFullFillmentCenter', {
          ...callbacks,
          onSuccess: undefined,
        });
      }

      const result = await getFulfillmentCenters(params);
      if (result?.data?.data) {
        originalOnSuccess?.(result.data.data);
      }
    },
    [getFulfillmentCenters, registerCallbacks],
  );

  return {
    getAllFulFillmentCenters,
    isLoading,
  };
};
