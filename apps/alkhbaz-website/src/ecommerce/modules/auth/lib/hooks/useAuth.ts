'use client';

import { useCallback } from 'react';

import { useCallbackRegistry } from '../../../../shared/hooks';
import { useAuthSafeActions } from './useAuthSafeActions';
import {
  AuthSafeActionCallbacks,
  TChangePassword,
  TCheckEmailUniqueness,
  TGetUser,
  TLogin,
  TSignup,
} from '../types';

export const useAuth = () => {
  const { callbacksRef, registerCallbacks } = useCallbackRegistry<AuthSafeActionCallbacks>();

  const { isLoading, createAccount, userLogin, changePassword, getUser, checkEmail } =
    useAuthSafeActions({
      callbacksRef,
    });

  const login = useCallback(
    async (params: TLogin, callbacks?: AuthSafeActionCallbacks['login']) => {
      const originalOnSuccess = callbacks?.onSuccess;

      const originalOnServerError = callbacks?.onServerError;
      const originalOnValidationError = callbacks?.onValidationError;
      if (callbacks) {
        registerCallbacks('login', {
          ...callbacks,
          onSuccess: undefined,
          onServerError: undefined,
          onValidationError: undefined,
        });
      }
      const result = await userLogin(params);
      if (result?.data?.error) {
        originalOnServerError?.(result?.data?.error);
        originalOnValidationError?.(result?.data?.error);
      }
      if (result?.data?.data) {
        originalOnSuccess?.(result?.data?.data);
      }
    },
    [userLogin, registerCallbacks],
  );

  const signup = useCallback(
    async (params: TSignup, callbacks?: AuthSafeActionCallbacks['signup']) => {
      const originalOnSuccess = callbacks?.onSuccess;
      const originalOnServerError = callbacks?.onServerError;
      const originalOnValidationError = callbacks?.onValidationError;
      if (callbacks) {
        registerCallbacks('signup', {
          ...callbacks,
          onSuccess: undefined,
          onServerError: undefined,
          onValidationError: undefined,
        });
      }

      const result = await createAccount(params);
      if (result?.data?.error) {
        originalOnServerError?.(result?.data?.error);
        originalOnValidationError?.(result?.data?.error);
      }
      if (result?.data?.data) {
        originalOnSuccess?.(result?.data?.data);
      }
    },
    [createAccount, registerCallbacks],
  );
  const changeAuthPassword = useCallback(
    async (params: TChangePassword, callbacks?: AuthSafeActionCallbacks['changedPassword']) => {
      const originalOnSuccess = callbacks?.onSuccess;
      if (callbacks) {
        registerCallbacks('changedPassword', {
          ...callbacks,
          onSuccess: undefined,
        });
      }

      const result = await changePassword(params);
      if (result?.data?.data) {
        originalOnSuccess?.(result?.data?.data);
      }
    },
    [changePassword, registerCallbacks],
  );

  const getCurrentUser = useCallback(
    async (params: TGetUser, callbacks?: AuthSafeActionCallbacks['getUser']) => {
      const originalOnSuccess = callbacks?.onSuccess;
      if (callbacks) {
        registerCallbacks('getUser', {
          ...callbacks,
          onSuccess: undefined,
        });
      }

      const result = await getUser(params);
      if (result?.data?.data) {
        originalOnSuccess?.(result?.data?.data);
      }
    },
    [getUser, registerCallbacks],
  );

  const checkEmailUniqueness = useCallback(
    async (
      params: TCheckEmailUniqueness,
      callbacks?: AuthSafeActionCallbacks['checkEmailUniqueness'],
    ) => {
      const originalOnSuccess = callbacks?.onSuccess;
      const originalOnServer = callbacks?.onServerError;
      if (callbacks) {
        registerCallbacks('checkEmailUniqueness', {
          ...callbacks,
          onSuccess: undefined,
          onServerError: undefined,
        });
      }

      const result = await checkEmail(params);

      if (result?.data?.data) {
        originalOnSuccess?.(result?.data?.data);
      } else {
        originalOnServer?.(result?.data?.data);
      }
    },
    [checkEmail, registerCallbacks],
  );

  return {
    login,
    signup,
    getCurrentUser,
    checkEmailUniqueness,
    changeAuthPassword,
    isLoading,
  };
};
