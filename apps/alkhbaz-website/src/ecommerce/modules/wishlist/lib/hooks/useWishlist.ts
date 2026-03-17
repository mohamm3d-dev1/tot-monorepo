'use client';

import { useCallback } from 'react';

import { useCallbackRegistry } from '../../../../shared/hooks';
import { TAddWishList, TRemoveWishList, WishListSafeActionCallbacks } from '../types';
import { useWishListSafeActions } from './useSafeActionWishlist';

export const useWishList = () => {
  const { callbacksRef, registerCallbacks } = useCallbackRegistry<WishListSafeActionCallbacks>();

  const { addWishList, removeWishList, requestDefaultWishList, isLoading } = useWishListSafeActions(
    {
      callbacksRef,
    },
  );

  const addWishListItem = useCallback(
    async (params: TAddWishList, callbacks?: WishListSafeActionCallbacks['addWishlistItem']) => {
      const originalOnSuccess = callbacks?.onSuccess;
      if (callbacks) {
        registerCallbacks('addWishlistItem', {
          ...callbacks,
          onSuccess: undefined,
        });
      }

      const result = await addWishList(params);
      if (result?.data?.data) {
        originalOnSuccess?.(result.data.data);
      }
      return result;
    },
    [addWishList, registerCallbacks],
  );
  const removeWishListItem = useCallback(
    async (
      params: TRemoveWishList,
      callbacks?: WishListSafeActionCallbacks['removeWishlistItem'],
    ) => {
      const originalOnSuccess = callbacks?.onSuccess;
      if (callbacks) {
        registerCallbacks('removeWishlistItem', {
          ...callbacks,
          onSuccess: undefined,
        });
      }

      const result = await removeWishList(params);
      if (result?.data?.data) {
        originalOnSuccess?.(result.data.data);
      }
      return result;
    },
    [removeWishList, registerCallbacks],
  );
  const requestDefaultWishListCall = useCallback(
    async (callbacks?: WishListSafeActionCallbacks['requestDefaultWishlistCb']) => {
      const originalOnSuccess = callbacks?.onSuccess;
      if (callbacks) {
        registerCallbacks('requestDefaultWishlistCb', {
          ...callbacks,
          onSuccess: undefined,
        });
      }

      const result = await requestDefaultWishList();
      if (result?.data?.data) {
        originalOnSuccess?.(result.data.data);
      }
      return result;
    },
    [requestDefaultWishList, registerCallbacks],
  );

  return {
    addWishListItem,
    removeWishListItem,
    isLoading,
    requestDefaultWishListCall,
  };
};
