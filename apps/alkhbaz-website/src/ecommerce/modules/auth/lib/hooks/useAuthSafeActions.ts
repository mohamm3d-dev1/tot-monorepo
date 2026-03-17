'use client';
import { Actions } from '@tot/core';

import { useSafeAction } from '../../../../shared/hooks';
import { AuthSafeActionCallbacks } from '../types';

interface IProps {
  callbacksRef: React.RefObject<AuthSafeActionCallbacks>;
}

export const useAuthSafeActions = ({ callbacksRef }: IProps) => {
  const { executeAsync: userLogin, isPending: isLogging } = useSafeAction(
    Actions.graph.account.login,
    {
      onSuccess: (result) => {
        callbacksRef.current.login.onSuccess?.(result?.data?.data);
      },
      onError: (error) => {
        if (error?.error?.serverError) {
          callbacksRef.current.login.onServerError?.(error?.error?.serverError);
        } else if (error?.error?.validationErrors) {
          callbacksRef.current.login.onValidationError?.(error?.error?.validationErrors);
        }
      },
      onExecute: () => {
        callbacksRef.current.login.onExecute?.();
      },
      onSettled: () => {
        callbacksRef.current.login.onSettled?.();
      },
    },
  );

  const { executeAsync: createAccount, isPending: isCreating } = useSafeAction(
    Actions.graph.account.signUp,
    {
      onSuccess: (result) => {
        callbacksRef.current.signup.onSuccess?.(result?.data?.data);
      },
      onError: (error) => {
        if (error?.error?.serverError) {
          callbacksRef.current.signup.onServerError?.(error?.error?.serverError);
        } else if (error?.error?.validationErrors) {
          callbacksRef.current.signup.onValidationError?.(error?.error?.validationErrors);
        }
      },
      onExecute: () => {
        callbacksRef.current.signup.onExecute?.();
      },
      onSettled: () => {
        callbacksRef.current.signup.onSettled?.();
      },
    },
  );

  const { executeAsync: getUser, isPending: isGetting } = useSafeAction(
    Actions.graph.account.getCurrentUser,
    {
      onSuccess: (result) => {
        callbacksRef.current.getUser.onSuccess?.(result?.data?.data);
      },
      onError: (error) => {
        if (error?.error?.serverError) {
          callbacksRef.current.getUser.onServerError?.(error?.error?.serverError);
        } else if (error?.error?.validationErrors) {
          callbacksRef.current.getUser.onValidationError?.(error?.error?.validationErrors);
        }
      },
      onExecute: () => {
        callbacksRef.current.getUser.onExecute?.();
      },
      onSettled: () => {
        callbacksRef.current.getUser.onSettled?.();
      },
    },
  );

  const { executeAsync: checkEmail, isPending: isChecking } = useSafeAction(
    Actions.graph.account.checkEmailUniqueness,
    {
      onSuccess: (result) => {
        callbacksRef.current.checkEmailUniqueness.onSuccess?.(result?.data);
      },
      onError: (error) => {
        if (error?.error?.serverError) {
          callbacksRef.current.checkEmailUniqueness.onServerError?.(error?.error?.serverError);
        } else if (error?.error?.validationErrors) {
          callbacksRef.current.checkEmailUniqueness.onValidationError?.(
            error?.error?.validationErrors,
          );
        }
      },
      onExecute: () => {
        callbacksRef.current.checkEmailUniqueness.onExecute?.();
      },
      onSettled: () => {
        callbacksRef.current.checkEmailUniqueness.onSettled?.();
      },
    },
  );
  const { executeAsync: changePassword, isPending: isChanging } = useSafeAction(
    Actions.graph.account.changePassword,
    {
      onSuccess: (result) => {
        callbacksRef.current.changedPassword.onSuccess?.(result?.data?.data);
      },
      onError: (error) => {
        if (error?.error?.serverError) {
          callbacksRef.current.changedPassword.onServerError?.(error?.error?.serverError);
        } else if (error?.error?.validationErrors) {
          callbacksRef.current.changedPassword.onValidationError?.(error?.error?.validationErrors);
        }
      },
      onExecute: () => {
        callbacksRef.current.changedPassword.onExecute?.();
      },
      onSettled: () => {
        callbacksRef.current.changedPassword.onSettled?.();
      },
    },
  );

  return {
    // Cart actions
    userLogin,
    createAccount,
    getUser,
    checkEmail,
    changePassword,
    // Loading states
    isLoading: isLogging || isCreating || isGetting || isChecking || isChanging,
  };
};
