'use client';

import { useCallback } from 'react';

import { useCallbackRegistry } from '../../../../shared/hooks';
import { AddressSafeActionCallbacks, TAddAddress, TDeleteAddress, TUpdateAddress } from '../types';
import { useAddressSafeActions } from './useAdressSafeActions';

export const useAddress = () => {
  const { callbacksRef, registerCallbacks } = useCallbackRegistry<AddressSafeActionCallbacks>();

  const { addAddressAction, deleteAddressAction, editAddressAction, isLoading } =
    useAddressSafeActions({
      callbacksRef,
    });

  const addMyAddress = useCallback(
    async (params: TAddAddress, callbacks?: AddressSafeActionCallbacks['addAddress']) => {
      const originalOnSuccess = callbacks?.onSuccess;
      if (callbacks) {
        registerCallbacks('addAddress', {
          ...callbacks,
          onSuccess: undefined,
        });
      }

      const result = await addAddressAction(params);
      if (result?.data?.data) {
        originalOnSuccess?.(result.data.data);
      }
      return result;
    },
    [addAddressAction, registerCallbacks],
  );
  const updateMyAddress = useCallback(
    async (params: TUpdateAddress, callbacks?: AddressSafeActionCallbacks['editAddress']) => {
      const originalOnSuccess = callbacks?.onSuccess;
      if (callbacks) {
        registerCallbacks('editAddress', {
          ...callbacks,
          onSuccess: undefined,
        });
      }
      const result = await editAddressAction(params);
      if (result?.data?.data) {
        originalOnSuccess?.(result.data.data);
      }
      return result;
    },
    [editAddressAction, registerCallbacks],
  );
  const deleteMyAddress = useCallback(
    async (params: TDeleteAddress, callbacks?: AddressSafeActionCallbacks['removeAddress']) => {
      const originalOnSuccess = callbacks?.onSuccess;
      if (callbacks) {
        registerCallbacks('removeAddress', {
          ...callbacks,
          onSuccess: undefined,
        });
      }

      const result = await deleteAddressAction(params);
      if (result?.data?.data) {
        originalOnSuccess?.(result.data.data);
      }
      return result;
    },
    [deleteAddressAction, registerCallbacks],
  );

  return {
    addMyAddress,
    updateMyAddress,
    deleteMyAddress,
    isLoading,
  };
};
