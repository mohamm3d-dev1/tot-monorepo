'use client';

import React from 'react';
import { Actions, GDTO } from '@tot/core';

import { useSafeAction } from '../../../../shared/hooks';
import { CategorySafeActionCallbacks } from '../types';

interface IProps {
  callbacksRef: React.RefObject<CategorySafeActionCallbacks>;
}

export const useCategorySafeActions = ({ callbacksRef }: IProps) => {
  const { executeAsync: getCategories, isPending: isFetching } = useSafeAction(
    Actions.graph.category.searchCategories,
    {
      onSuccess: (result) => {
        callbacksRef.current.getCategories.onSuccess?.(
          result?.data?.data as GDTO.ICategoryConnectionDTO,
        );
      },
      onError: (error) => {
        if (error?.error?.serverError) {
          callbacksRef.current.getCategories.onServerError?.(error?.error?.serverError);
        } else if (error?.error?.validationErrors) {
          callbacksRef.current.getCategories.onValidationError?.(error?.error?.validationErrors);
        }
      },
      onExecute: () => {
        callbacksRef.current.getCategories.onExecute?.();
      },
      onSettled: () => {
        callbacksRef.current.getCategories.onSettled?.();
      },
    },
  );
  const { executeAsync: getChildCategories, isPending: isFetchingChildCategories } = useSafeAction(
    Actions.graph.category.getChildCategories,
    {
      onSuccess: (result) => {
        callbacksRef.current.getChildCategories.onSuccess?.(
          result?.data?.data as GDTO.ICategoryDTO[],
        );
      },
      onError: (error) => {
        if (error?.error?.serverError) {
          callbacksRef.current.getChildCategories.onServerError?.(error?.error?.serverError);
        } else if (error?.error?.validationErrors) {
          callbacksRef.current.getChildCategories.onValidationError?.(
            error?.error?.validationErrors,
          );
        }
      },
      onExecute: () => {
        callbacksRef.current.getChildCategories.onExecute?.();
      },
      onSettled: () => {
        callbacksRef.current.getChildCategories.onSettled?.();
      },
    },
  );

  return {
    getCategories,
    getChildCategories,
    isLoading: isFetching || isFetchingChildCategories,
  };
};
