'use client';

import React from 'react';
import { Actions } from '@tot/core';

import { useSafeAction } from '../../../../shared/hooks';
import { PaymentSafeActionCallbacks } from '../types';

interface IProps {
  callbacksRef: React.RefObject<PaymentSafeActionCallbacks>;
}

export const usePaymentSafeActions = ({ callbacksRef }: IProps) => {
  const { executeAsync: loadPaymentConfigAction, isPending: isLoadingPaymentConfig } =
    useSafeAction(Actions.graph.payment.loadConfiguration, {
      onSuccess: (result) => {
        callbacksRef.current.loadPaymentConfig.onSuccess?.(result?.data?.data);
      },
      onError: (error) => {
        if (error?.error?.serverError) {
          callbacksRef.current.loadPaymentConfig.onServerError?.(error?.error?.serverError);
        } else if (error?.error?.validationErrors) {
          callbacksRef.current.loadPaymentConfig.onValidationError?.(
            error?.error?.validationErrors,
          );
        }
      },
      onExecute: () => {
        callbacksRef.current.loadPaymentConfig.onExecute?.();
      },
      onSettled: () => {
        callbacksRef.current.loadPaymentConfig.onSettled?.();
      },
    });

  const { executeAsync: isPaymentHasGatewayAction, isPending: isLoadingPaymentHasGateway } =
    useSafeAction(Actions.graph.payment.isPaymentMethodHasGateway, {
      onSuccess: (result) => {
        callbacksRef.current.isPaymentHasGateway.onSuccess?.(result?.data?.data);
      },
      onError: (error) => {
        if (error?.error?.serverError) {
          callbacksRef.current.isPaymentHasGateway.onServerError?.(error?.error?.serverError);
        } else if (error?.error?.validationErrors) {
          callbacksRef.current.isPaymentHasGateway.onValidationError?.(
            error?.error?.validationErrors,
          );
        }
      },
      onExecute: () => {
        callbacksRef.current.isPaymentHasGateway.onExecute?.();
      },
      onSettled: () => {
        callbacksRef.current.isPaymentHasGateway.onSettled?.();
      },
    });

  return {
    loadPaymentConfigAction,
    isPaymentHasGatewayAction,
    isLoading: isLoadingPaymentConfig || isLoadingPaymentHasGateway,
  };
};
