'use client';

import React, { memo } from 'react';
import { Session } from 'next-auth';
import { MiniProfile } from '@/common/organisms/profile/MiniProfile';
import { Button, Image, useQueryParams, useSonnerToast } from '@tot/ui';
import { ChevronDown, LogOut, PackageCheck, User } from 'lucide-react';
import { Link } from '@navigation';
import { AccountComponentProps } from '../../../lib';
import { IButtonWithIconProps } from '@/common/molecules/ButtonWithIcon';

type TProfileHeaderModal = AccountComponentProps & {
  t?: any;
  onLogout: () => Promise<void>;
  session: Session | null;
};
const ProfileHeaderModalComp = ({ t, onLogout, locale, session }: TProfileHeaderModal) => {
  const { createQueryFromObject } = useQueryParams();
  const { toast } = useSonnerToast();
  const handleLogout = async () => {
    try {
      await onLogout();
    } catch (error) {
      toast({
        title: t('GENERIC_ERR_MSG'),
        variant: 'error',
      });
      console.error('Logout failed:', error);
      return;
    }
  };
  const items: Array<IButtonWithIconProps> = [
    {
      asLink: {
        href: '/profile/my-account',
        linkTag: Link,
      },
      icon: { src: User, align: 'start' as const },
      button: {
        text: t('profile'),
        'aria-label': 'profile',
      },
    },
    {
      asLink: {
        href: '/profile/my-orders',
        linkTag: Link,
      },
      icon: { src: PackageCheck, align: 'start' as const },
      button: {
        text: t('orders'),
        'aria-label': 'orders',
      },
    },
    {
      icon: { src: LogOut, align: 'start' as const, className: 'text-[#B12F30]' },
      button: {
        text: t('logout'),
        'aria-label': 'logout',
        className: 'text-[#B12F30] hover:bg-[#FFE8E8]',
        onClick: handleLogout,
      },
    },
  ];
  return (
    <MiniProfile
      locale={locale}
      isAuthorized={session?.isAuthorized ?? false}
      user={{
        items: items,
      }}
      trigger={{
        triggerContent: (
          <Button
            aria-label='user dropdown'
            className='flex gap-4 me-4 items-center shadow-none p-0 text-base focus-within:outline-none'
          >
            <Image width={24} height={24} src={'/images/navbar/icons/person.svg'} alt={'Profile'} />
            <div className='flex gap-1 items-center'>
              {session?.user?.firstName}
              <ChevronDown />
            </div>
          </Button>
        ),
      }}
      nonUser={{
        button: {
          'aria-label': t('signIn'),
          text: t('signIn'),
          onClick: () => {
            createQueryFromObject({ auth: 'login' });
          },
          className: `bg-primary py-2! w-[162px] me-8 hover:bg-[#4d4375] px-3 transition-all font-bold text-base rounded-lg text-white`,
        },
        icon: {
          src: '/images/navbar/icons/user.svg',
          align: 'start',
        },
      }}
    />
  );
};

export const ProfileHeaderModal = memo(ProfileHeaderModalComp);
