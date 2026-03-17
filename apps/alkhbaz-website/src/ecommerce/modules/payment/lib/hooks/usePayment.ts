'use client';

import { useCallback } from 'react';

import { useCallbackRegistry } from '../../../../shared/hooks';
import { usePaymentSafeActions } from './usePaymentSafeActions';
import {
  IPaymentHandler,
  PaymentSafeActionCallbacks,
  TIsPaymentHasGateway,
  TLoadPaymentConfigParams,
} from '../types';
import { Paymob, QNB } from '../gateway-handlers';

export const usePayment = () => {
  const { callbacksRef, registerCallbacks } = useCallbackRegistry<PaymentSafeActionCallbacks>();

  const { isPaymentHasGatewayAction, loadPaymentConfigAction, isLoading } = usePaymentSafeActions({
    callbacksRef,
  });

  const loadPaymentConfiguration = useCallback(
    async (
      params: TLoadPaymentConfigParams,
      callbacks?: PaymentSafeActionCallbacks['loadPaymentConfig'],
    ) => {
      const originalOnSuccess = callbacks?.onSuccess;
      if (callbacks) {
        registerCallbacks('loadPaymentConfig', {
          ...callbacks,
          onSuccess: undefined,
        });
      }

      const result = await loadPaymentConfigAction(params);
      if (result?.data?.data) {
        originalOnSuccess?.(result.data.data);
      }
      return result;
    },
    [loadPaymentConfigAction, registerCallbacks],
  );

  const isPaymentHasMethodGatewayAction = useCallback(
    async (
      params: TIsPaymentHasGateway,
      callbacks?: PaymentSafeActionCallbacks['isPaymentHasGateway'],
    ) => {
      const originalOnSuccess = callbacks?.onSuccess;
      if (callbacks) {
        registerCallbacks('isPaymentHasGateway', {
          ...callbacks,
          onSuccess: undefined,
        });
      }

      const result = await isPaymentHasGatewayAction(params);
      if (result?.data) {
        originalOnSuccess?.(result.data.data);
      }
      return result;
    },
    [isPaymentHasGatewayAction, registerCallbacks],
  );

  const payAction = () => {
    return {
      pay: (paymentMethod: string, initialConfiguration: any): void | undefined => {
        const handlers = new Map<string, IPaymentHandler>([
          ['QnbMethod', QNB],
          ['PaymobMethod', Paymob],
        ]);

        const handler = handlers.get(paymentMethod);
        if (!handler) {
          throw new Error(`Unsupported payment method: ${paymentMethod}`);
        }

        return handler.pay(initialConfiguration);
      },
    };
  };

  return {
    loadPaymentConfiguration,
    isPaymentHasMethodGatewayAction,
    payAction,
    isLoading,
  };
};
