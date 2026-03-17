'use client';

import { memo } from 'react';
import { AuthFactory } from './AuthFactory';
import { AuthFactoryConfiguration, AuthManagerProps, useAuth } from './lib';

function AuthManagerComponent({ template, locale }: AuthManagerProps) {
  const {
    option: templateOption,
    variant: { option: variantOption, props: variantProps },
  } = template;
  const { isLoading, login, signup, getCurrentUser, checkEmailUniqueness, changeAuthPassword } =
    useAuth();
  const enhancedProps: AuthFactoryConfiguration['variant']['props'] = {
    ...variantProps,
    locale,
    isLoading,
    login,
    signup,
    getCurrentUser,
    changeAuthPassword,
    checkEmailUniqueness,
  };

  return (
    <AuthFactory
      config={
        {
          option: templateOption,
          variant: {
            option: variantOption,
            props: enhancedProps,
          },
        } as AuthFactoryConfiguration
      }
    />
  );
}

export const AuthManager = memo(AuthManagerComponent);
