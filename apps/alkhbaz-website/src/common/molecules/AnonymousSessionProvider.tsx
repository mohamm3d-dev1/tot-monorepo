'use client';
import { signIn, useSession } from 'next-auth/react';
import React, { useEffect } from 'react';

import { Actions } from '@tot/core';

export const AnonymousSessionProvider = ({ children }: { children: React.ReactNode }) => {
  const session = useSession();

  const getAnonymousUser = async () => {
    const { data: userData } = (await Actions.graph.account.getCurrentUser()) ?? {};

    await signIn('default', {
      user: JSON.stringify(userData?.data),
      redirect: false,
    });
  };

  useEffect(() => {
    if (session?.status === 'unauthenticated') getAnonymousUser();
  }, [session?.status]);

  return <React.Fragment>{session ? children : null}</React.Fragment>;
};
