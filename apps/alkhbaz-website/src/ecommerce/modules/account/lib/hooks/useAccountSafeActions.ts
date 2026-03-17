'use client';

import React from 'react';
import { Actions, GDTO } from '@tot/core';

import { useSafeAction } from '../../../../shared/hooks';
import { AccountSafeActionCallbacks } from '../types';

interface IProps {
  callbacksRef: React.RefObject<AccountSafeActionCallbacks>;
}

export const useAccountSafeActions = ({ callbacksRef }: IProps) => {
  const { executeAsync: updateContact, isPending: isUpdating } = useSafeAction(
    Actions.graph.account.updateContact,
    {
      onSuccess: (result) => {
        callbacksRef.current.updateInfo.onSuccess?.(result?.data?.data as GDTO.IContactDTO);
      },
      onError: (error) => {
        if (error?.error?.serverError) {
          callbacksRef.current.updateInfo.onServerError?.(error?.error?.serverError);
        } else if (error?.error?.validationErrors) {
          callbacksRef.current.updateInfo.onValidationError?.(error?.error?.validationErrors);
        }
      },
      onExecute: () => {
        callbacksRef.current.updateInfo.onExecute?.();
      },
      onSettled: () => {
        callbacksRef.current.updateInfo.onSettled?.();
      },
    },
  );
  return {
    updateContact,
    isLoading: isUpdating,
  };
};
