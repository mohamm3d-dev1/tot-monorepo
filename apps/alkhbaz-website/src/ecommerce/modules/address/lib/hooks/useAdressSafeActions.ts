'use client';

import React from 'react';
import { Actions } from '@tot/core';

import { useSafeAction } from '../../../../shared/hooks';
import { AddressSafeActionCallbacks } from '../types';

interface IProps {
  callbacksRef: React.RefObject<AddressSafeActionCallbacks>;
}

export const useAddressSafeActions = ({ callbacksRef }: IProps) => {
  const { executeAsync: addAddressAction, isPending: isAdding } = useSafeAction(
    Actions.graph.account.addMyAddress,
    {
      onSuccess: (result) => {
        callbacksRef.current.addAddress.onSuccess?.(result?.data?.data);
      },
      onError: (error) => {
        if (error?.error?.serverError) {
          callbacksRef.current.addAddress.onServerError?.(error?.error?.serverError);
        } else if (error?.error?.validationErrors) {
          callbacksRef.current.addAddress.onValidationError?.(error?.error?.validationErrors);
        }
      },
      onExecute: () => {
        callbacksRef.current.addAddress.onExecute?.();
      },
      onSettled: () => {
        callbacksRef.current.addAddress.onSettled?.();
      },
    },
  );
  const { executeAsync: editAddressAction, isPending: isEditing } = useSafeAction(
    Actions.graph.account.updateMyAddress,
    {
      onSuccess: (result) => {
        callbacksRef.current.editAddress.onSuccess?.(result?.data?.data);
      },
      onError: (error) => {
        if (error?.error?.serverError) {
          callbacksRef.current.editAddress.onServerError?.(error?.error?.serverError);
        } else if (error?.error?.validationErrors) {
          callbacksRef.current.editAddress.onValidationError?.(error?.error?.validationErrors);
        }
      },
      onExecute: () => {
        callbacksRef.current.editAddress.onExecute?.();
      },
      onSettled: () => {
        callbacksRef.current.editAddress.onSettled?.();
      },
    },
  );
  const { executeAsync: deleteAddressAction, isPending: isDeleting } = useSafeAction(
    Actions.graph.account.deleteMyAddress,
    {
      onSuccess: (result) => {
        callbacksRef.current.removeAddress.onSuccess?.(result?.data?.data);
      },
      onError: (error) => {
        if (error?.error?.serverError) {
          callbacksRef.current.removeAddress.onServerError?.(error?.error?.serverError);
        } else if (error?.error?.validationErrors) {
          callbacksRef.current.removeAddress.onValidationError?.(error?.error?.validationErrors);
        }
      },
      onExecute: () => {
        callbacksRef.current.removeAddress.onExecute?.();
      },
      onSettled: () => {
        callbacksRef.current.removeAddress.onSettled?.();
      },
    },
  );
  return {
    addAddressAction,
    deleteAddressAction,
    editAddressAction,
    isLoading: isAdding || isEditing || isDeleting,
  };
};
