'use client';
import { useCallback } from 'react';

import { useProductSafeActions } from './useProductSafeAction';
import { useCallbackRegistry } from '../../../../shared/hooks';
import {
  ProductSafeActionCallbacks,
  TGetProducts,
  TGetProductsByCategory,
  TProductParams,
  TProductsParams,
} from '../types';

export const useProducts = () => {
  const { callbacksRef, registerCallbacks } = useCallbackRegistry<ProductSafeActionCallbacks>();

  const {
    getFeatureProducts,
    getProducts,
    getProductsByCategoryData,
    getProductDetailsBySlug,
    isLoading,
    result,
  } = useProductSafeActions({
    callbacksRef,
  });

  const getAllProducts = useCallback(
    async (params: TProductsParams, callbacks?: ProductSafeActionCallbacks['getProductsData']) => {
      const originalOnSuccess = callbacks?.onSuccess;
      if (callbacks) {
        registerCallbacks('getProductsData', {
          ...callbacks,
          onSuccess: undefined,
        });
      }
      const response = await getProducts(params);
      if (response?.data?.data) {
        originalOnSuccess?.(response.data.data);
      }
    },
    [getProducts, registerCallbacks],
  );

  const getFeaturedProducts = useCallback(
    async (params: TGetProducts, callbacks?: ProductSafeActionCallbacks['getFeatureProducts']) => {
      const originalOnSuccess = callbacks?.onSuccess;
      if (callbacks) {
        registerCallbacks('getFeatureProducts', {
          ...callbacks,
          onSuccess: undefined,
        });
      }

      const response = await getFeatureProducts(params);
      if (response?.data?.data) {
        originalOnSuccess?.(response.data.data);
      }
    },
    [getFeatureProducts, registerCallbacks],
  );
  const getProductsDataByCategory = useCallback(
    async (
      params: TGetProductsByCategory,
      callbacks?: ProductSafeActionCallbacks['getProductByCategory'],
    ) => {
      const originalOnSuccess = callbacks?.onSuccess;
      if (callbacks) {
        registerCallbacks('getProductByCategory', {
          ...callbacks,
          onSuccess: undefined,
        });
      }

      const response = await getProductsByCategoryData(params);
      if (response?.data?.data) {
        originalOnSuccess?.(response.data.data);
      }
    },
    [getProductsByCategoryData, registerCallbacks],
  );

  const getProductDetailsDataBySlug = useCallback(
    async (
      params: TProductParams,
      callbacks?: ProductSafeActionCallbacks['getProductDetailsBySlug'],
    ) => {
      const originalOnSuccess = callbacks?.onSuccess;
      if (callbacks) {
        registerCallbacks('getProductDetailsBySlug', {
          ...callbacks,
          onSuccess: undefined,
        });
      }

      const response = await getProductDetailsBySlug(params);
      if (response?.data?.data) {
        originalOnSuccess?.(response.data.data);
      }
    },
    [getProductDetailsBySlug, registerCallbacks],
  );

  return {
    getAllProducts,
    getFeaturedProducts,
    getProductsByCategory: getProductsDataByCategory,
    getProductDetailsBySlug: getProductDetailsDataBySlug,
    isLoading,
    result,
  };
};
