'use client';

import React from 'react';
import { Actions, GDTO } from '@tot/core';

import { useSafeAction } from '../../../../shared/hooks';
import { ProductSafeActionCallbacks } from '../types';

interface IProps {
  callbacksRef: React.RefObject<ProductSafeActionCallbacks>;
}

export const useProductSafeActions = ({ callbacksRef }: IProps) => {
  const {
    executeAsync: getProducts,
    isPending: isFetchingProducts,
    result,
  } = useSafeAction(Actions.graph.products.searchProducts, {
    onSuccess: (result) => {
      callbacksRef.current.getProductsData.onSuccess?.(
        result?.data?.data as GDTO.IProductConnectionDTO,
      );
    },
    onError: (error) => {
      if (error?.error?.serverError) {
        callbacksRef.current.getProductsData.onServerError?.(error?.error?.serverError);
      } else if (error?.error?.validationErrors) {
        callbacksRef.current.getProductsData.onValidationError?.(error?.error?.validationErrors);
      }
    },
    onExecute: () => {
      callbacksRef.current.getProductsData.onExecute?.();
    },
    onSettled: () => {
      callbacksRef.current.getProductsData.onSettled?.();
    },
  });
  const { executeAsync: getFeatureProducts, isPending: isFetchingFeaturedProducts } = useSafeAction(
    Actions.graph.products.getFeaturedProducts,
    {
      onSuccess: (result) => {
        callbacksRef.current.getFeatureProducts.onSuccess?.(result?.data?.data);
      },
      onError: (error) => {
        if (error?.error?.serverError) {
          callbacksRef.current.getFeatureProducts.onServerError?.(error?.error?.serverError);
        } else if (error?.error?.validationErrors) {
          callbacksRef.current.getFeatureProducts.onValidationError?.(
            error?.error?.validationErrors,
          );
        }
      },
      onExecute: () => {
        callbacksRef.current.getFeatureProducts.onExecute?.();
      },
      onSettled: () => {
        callbacksRef.current.getFeatureProducts.onSettled?.();
      },
    },
  );
  const { executeAsync: getProductsByCategoryData, isPending: isFetchingProductsCategory } =
    useSafeAction(Actions.graph.products.getProductCategoryBySlug, {
      onSuccess: (result) => {
        callbacksRef.current.getProductByCategory.onSuccess?.(result?.data?.data);
      },
      onError: (error) => {
        if (error?.error?.serverError) {
          callbacksRef.current.getProductByCategory.onServerError?.(error?.error?.serverError);
        } else if (error?.error?.validationErrors) {
          callbacksRef.current.getProductByCategory.onValidationError?.(
            error?.error?.validationErrors,
          );
        }
      },
      onExecute: () => {
        callbacksRef.current.getProductByCategory.onExecute?.();
      },
      onSettled: () => {
        callbacksRef.current.getProductByCategory.onSettled?.();
      },
    });

  const { executeAsync: getProductDetailsBySlug, isPending: isFetchingProductBySlug } =
    useSafeAction(Actions.graph.products.getProductBySlug, {
      onSuccess: (result) => {
        callbacksRef.current.getProductDetailsBySlug.onSuccess?.(
          result?.data?.data as GDTO.IProductDTO,
        );
      },
      onError: (error) => {
        if (error?.error?.serverError) {
          callbacksRef.current.getProductDetailsBySlug.onServerError?.(error?.error?.serverError);
        } else if (error?.error?.validationErrors) {
          callbacksRef.current.getProductDetailsBySlug.onValidationError?.(
            error?.error?.validationErrors,
          );
        }
      },
      onExecute: () => {
        callbacksRef.current.getProductDetailsBySlug.onExecute?.();
      },
      onSettled: () => {
        callbacksRef.current.getProductDetailsBySlug.onSettled?.();
      },
    });
  return {
    getProducts,
    getFeatureProducts,
    getProductsByCategoryData,
    getProductDetailsBySlug,
    isLoading:
      isFetchingProducts ||
      isFetchingFeaturedProducts ||
      isFetchingProductsCategory ||
      isFetchingProductBySlug,
    result,
  };
};
