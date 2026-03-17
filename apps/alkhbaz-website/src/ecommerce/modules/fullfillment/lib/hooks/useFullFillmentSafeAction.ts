'use client';

import React from 'react';
import { Actions, GDTO } from '@tot/core';

import { useSafeAction } from '../../../../shared/hooks';
import { FullFillmentCenterSafeActionCallbacks } from '../types';

interface IProps {
  callbacksRef: React.RefObject<FullFillmentCenterSafeActionCallbacks>;
}

export const useFulfillmentCentersSafeActions = ({ callbacksRef }: IProps) => {
  const { executeAsync: getFulfillmentCenters, isExecuting } = useSafeAction(
    Actions.graph.fulfillmentCenters.getFulfillmentCenters,
    {
      onSuccess: (result) => {
        callbacksRef.current.getFullFillmentCenter.onSuccess?.(
          result?.data?.data as GDTO.IFulfillmentCenterConnectionDTO,
        );
      },
      onError: (error) => {
        if (error?.error?.serverError) {
          callbacksRef.current.getFullFillmentCenter.onServerError?.(error?.error?.serverError);
        } else if (error?.error?.validationErrors) {
          callbacksRef.current.getFullFillmentCenter.onValidationError?.(
            error?.error?.validationErrors,
          );
        }
      },
      onExecute: () => {
        callbacksRef.current.getFullFillmentCenter.onExecute?.();
      },
      onSettled: () => {
        callbacksRef.current.getFullFillmentCenter.onSettled?.();
      },
    },
  );

  return {
    getFulfillmentCenters,
    isLoading: isExecuting,
  };
};
