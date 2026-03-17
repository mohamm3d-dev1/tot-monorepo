'use client';
import { AccountManager } from '@/ecommerce/modules/account';
import { GDTO } from '@tot/core';
import { useSession } from 'next-auth/react';

export const MyAccountWrapper = ({ data, locale }: { data: GDTO.IContactDTO; locale: string }) => {
  const { data: session } = useSession();

  return (
    <AccountManager
      locale={locale}
      template={{
        option: 'mini',
        variant: {
          option: 'myAccountInfoList',
          props: {
            data,
            session,
          },
        },
      }}
    />
  );
};
