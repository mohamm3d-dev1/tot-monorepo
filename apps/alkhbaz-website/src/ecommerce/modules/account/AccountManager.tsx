'use client';

import { memo } from 'react';
import { AccountFactoryConfiguration, AccountManagerProps, useAccount } from './lib';
import { AccountFactory } from './AccountFactory';

function AccountManagerComponent({ template, locale }: AccountManagerProps) {
  const {
    option: templateOption,
    variant: { option: variantOption, props: variantProps },
  } = template;
  const { updateProfileInfo, isLoading } = useAccount();
  const enhancedProps: AccountFactoryConfiguration['variant']['props'] = {
    ...variantProps,
    updateProfileInfo,
    isLoading,
    locale,
  };

  return (
    <AccountFactory
      config={
        {
          option: templateOption,
          variant: {
            option: variantOption,
            props: enhancedProps,
          },
        } as AccountFactoryConfiguration
      }
    />
  );
}

export const AccountManager = memo(AccountManagerComponent);
