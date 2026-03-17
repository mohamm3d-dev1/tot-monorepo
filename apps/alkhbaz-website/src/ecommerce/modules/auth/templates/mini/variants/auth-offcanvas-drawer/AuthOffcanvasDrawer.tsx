'use client';

import { useAppStore, useLoader, useQueryParams, useSonnerToast } from '@tot/ui';
import { AuthOffcanvasDrawer as AuthOffcanvasDrawerComponent } from '@/common';

import { AuthComponentProps } from '../../../../lib';
import { onUserLogin, onUserSignup } from './helpers';
import { useState } from 'react';

type IAuthOffcanvasDrawer = AuthComponentProps & {
  searchParams: any;
  session: any;
  t: any;
  onLogin: (session: any) => Promise<void>;
};

export const AuthOffcanvasDrawer = ({
  isLoading,
  locale,
  login,
  signup,
  getCurrentUser,
  checkEmailUniqueness,
  session,
  t,
  searchParams,
  onLogin,
}: IAuthOffcanvasDrawer) => {
  const { showLoader, hideLoader } = useLoader();
  const [tab, setTab] = useState<'login' | 'signup'>(
    (searchParams.get('auth') as 'login' | 'signup' | undefined) ?? 'login',
  );
  const { modifyQueryParams } = useQueryParams();
  const { cart } = useAppStore((state) => ({
    cart: state.cart.default,
  }));

  const { toast } = useSonnerToast();

  return (
    <AuthOffcanvasDrawerComponent
      tab={tab}
      setTab={setTab}
      searchParams={searchParams}
      session={session}
      t={t}
      onLogin={async (values: any, formikHelpers: any) => {
        showLoader();
        await onUserLogin(values, formikHelpers, getCurrentUser, login, onLogin, t, cart, toast);
        hideLoader();
      }}
      onResetPassword={async () => {
        showLoader();
        modifyQueryParams('auth');
        toast({
          title: t(`resetPasswordSuccess`),
          variant: 'success',
        });
        hideLoader();
      }}
      onSignup={async (values: any, formikHelpers: any) => {
        showLoader();
        await onUserSignup(
          values,
          formikHelpers,
          signup,
          checkEmailUniqueness,
          t,
          () => setTab('login'),
          toast,
        );
        hideLoader();
      }}
    />
  );
};
