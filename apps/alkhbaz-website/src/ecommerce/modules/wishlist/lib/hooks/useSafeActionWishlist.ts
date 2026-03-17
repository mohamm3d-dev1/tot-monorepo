'use client';

import React from 'react';
import { Actions } from '@tot/core';

import { useSafeAction } from '../../../../shared/hooks';
import { WishListSafeActionCallbacks } from '../types';

interface IProps {
  callbacksRef: React.RefObject<WishListSafeActionCallbacks>;
}

export const useWishListSafeActions = ({ callbacksRef }: IProps) => {
  const { executeAsync: addWishList, isPending: isAdding } = useSafeAction(
    Actions.graph.account.addWishlistItem,
    {
      onSuccess: (result) => {
        callbacksRef?.current?.addWishlistItem?.onSuccess?.(result?.data?.data);
      },
      onError: (error) => {
        if (error?.error?.serverError) {
          callbacksRef?.current?.addWishlistItem?.onServerError?.(error?.error?.serverError);
        } else if (error?.error?.validationErrors) {
          callbacksRef?.current?.addWishlistItem?.onValidationError?.(
            error?.error?.validationErrors,
          );
        }
      },
      onExecute: () => {
        callbacksRef?.current?.addWishlistItem?.onExecute?.();
      },
      onSettled: () => {
        callbacksRef?.current?.addWishlistItem?.onSettled?.();
      },
    },
  );
  const { executeAsync: removeWishList, isPending: isRemoving } = useSafeAction(
    Actions.graph.account.removeProductFromWishlist,
    {
      onSuccess: (result) => {
        callbacksRef?.current?.removeWishlistItem?.onSuccess?.(result?.data?.data);
      },
      onError: (error) => {
        if (error?.error?.serverError) {
          callbacksRef?.current?.removeWishlistItem?.onServerError?.(error?.error?.serverError);
        } else if (error?.error?.validationErrors) {
          callbacksRef?.current?.removeWishlistItem?.onValidationError?.(
            error?.error?.validationErrors,
          );
        }
      },
      onExecute: () => {
        callbacksRef?.current?.removeWishlistItem?.onExecute?.();
      },
      onSettled: () => {
        callbacksRef?.current?.removeWishlistItem?.onSettled?.();
      },
    },
  );
  const { executeAsync: requestDefaultWishList, isPending: isFetchDefault } = useSafeAction(
    Actions.graph.account.requestDefaultWishlist,
    {
      onSuccess: (result) => {
        callbacksRef?.current?.requestDefaultWishlistCb?.onSuccess?.(result?.data?.data as string);
      },
      onError: (error) => {
        if (error?.error?.serverError) {
          callbacksRef?.current?.requestDefaultWishlistCb?.onServerError?.(
            error?.error?.serverError,
          );
        } else if (error?.error?.validationErrors) {
          callbacksRef?.current?.requestDefaultWishlistCb?.onValidationError?.(
            error?.error?.validationErrors,
          );
        }
      },
      onExecute: () => {
        callbacksRef?.current?.requestDefaultWishlistCb?.onExecute?.();
      },
      onSettled: () => {
        callbacksRef?.current?.requestDefaultWishlistCb?.onSettled?.();
      },
    },
  );

  return {
    addWishList,
    removeWishList,
    requestDefaultWishList,
    isLoading: isAdding || isRemoving || isFetchDefault,
  };
};
