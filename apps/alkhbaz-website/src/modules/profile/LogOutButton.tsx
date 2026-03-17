'use client';
import { LogOut } from 'lucide-react';
import { signOut } from 'next-auth/react';
import { useTranslations } from 'next-intl';

import { Button, useLoader } from '@tot/ui';

export const LogOutButton = () => {
  const t = useTranslations('profile');
  const { hideLoader, showLoader } = useLoader();

  const onLogout = async () => {
    showLoader();
    await signOut({ callbackUrl: '/' });
    hideLoader();
  };

  return (
    <Button
      aria-label={t('logout')}
      variant='ghost'
      className='lg:h-[50px] text-sm h-9 flex justify-start gap-2.5 items-center lg:text-base leading-[140%] bg-danger/20 rounded-full border border-danger text-danger'
      onClick={(e) => {
        e.preventDefault();
        onLogout();
      }}
    >
      <LogOut className='text-danger p-0' /> {t('logout')}
    </Button>
  );
};
