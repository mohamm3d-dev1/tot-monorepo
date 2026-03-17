'use client';

import { useCallback } from 'react';

import { useCallbackRegistry } from '../../../../shared/hooks';
import { AccountSafeActionCallbacks, TUpdateAccount } from '../types';
import { useAccountSafeActions } from './useAccountSafeActions';

export const useAccount = () => {
  const { callbacksRef, registerCallbacks } = useCallbackRegistry<AccountSafeActionCallbacks>();

  const { updateContact, isLoading } = useAccountSafeActions({
    callbacksRef,
  });

  const updateProfileInfo = useCallback(
    async (params: TUpdateAccount, callbacks?: AccountSafeActionCallbacks['updateInfo']) => {
      const originalOnSuccess = callbacks?.onSuccess;
      if (callbacks) {
        registerCallbacks('updateInfo', {
          ...callbacks,
          onSuccess: undefined,
        });
      }

      const result = await updateContact(params);
      if (result?.data?.data) {
        originalOnSuccess?.(result.data.data);
      }
      return result;
    },
    [updateContact, registerCallbacks],
  );

  return {
    updateProfileInfo,
    isLoading,
  };
};
