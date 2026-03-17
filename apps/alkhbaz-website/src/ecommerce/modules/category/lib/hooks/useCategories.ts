'use client';

import { useCallback } from 'react';

import { useCallbackRegistry } from '../../../../shared/hooks';
import { useCategorySafeActions } from './useSafeActionCategory';
import { CategorySafeActionCallbacks, TChildCategories, TGetCategories } from '../types';

export const useCategories = () => {
  const { callbacksRef, registerCallbacks } = useCallbackRegistry<CategorySafeActionCallbacks>();

  const { getCategories, getChildCategories, isLoading } = useCategorySafeActions({
    callbacksRef,
  });

  const getAllCategories = useCallback(
    async (params: TGetCategories, callbacks?: CategorySafeActionCallbacks['getCategories']) => {
      const originalOnSuccess = callbacks?.onSuccess;
      if (callbacks) {
        registerCallbacks('getCategories', {
          ...callbacks,
          onSuccess: undefined,
        });
      }

      const result = await getCategories(params);
      if (result?.data?.data) {
        originalOnSuccess?.(result.data.data);
      }
      return result;
    },
    [getCategories, registerCallbacks],
  );
  const getChildCategoriesData = useCallback(
    async (
      params: TChildCategories,
      callbacks?: CategorySafeActionCallbacks['getChildCategories'],
    ) => {
      const originalOnSuccess = callbacks?.onSuccess;
      if (callbacks) {
        registerCallbacks('getChildCategories', {
          ...callbacks,
          onSuccess: undefined,
        });
      }

      const result = await getChildCategories(params);
      if (result?.data?.data) {
        originalOnSuccess?.(result.data.data);
      }
      return result;
    },
    [getChildCategories, registerCallbacks],
  );

  return {
    getAllCategories,
    getChildCategoriesData,
    isLoading,
  };
};
