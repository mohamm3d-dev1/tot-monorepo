'use client';
import { User, ShoppingCart, Heart } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Tabs } from '@/common';
import { Link, usePathname } from '@navigation';

export const ProfileTabs = () => {
  const t = useTranslations('profile');
  const pathname = usePathname();
  const tabs = [
    {
      button: {
        'aria-label': t('accountInfo'),
        text: t('accountInfo'),
      },
      asLink: {
        href: '/profile/my-account',
        linkTag: Link,
      },
      icon: {
        src: User,
        align: 'start' as const,
      },
      id: 'my-account',
    },

    {
      button: {
        'aria-label': t('wishlist'),
        text: t('wishlist'),
      },
      asLink: {
        href: '/profile/wishlist',
        linkTag: Link,
      },
      icon: {
        src: Heart,
        align: 'start' as const,
      },
      id: 'wishlist',
    },
    {
      button: {
        text: t('myOrders'),
        'aria-label': t('myOrders'),
      },
      asLink: {
        href: '/profile/my-orders',
        linkTag: Link,
      },
      icon: {
        src: ShoppingCart,
        align: 'start' as const,
      },
      id: 'my-orders',
    },
  ];

  return (
    <div className='w-full flex justify-center'>
      <Tabs
        tabs={tabs}
        showIcons={false}
        activeId={pathname.split('/').at(-1) || 'my-account'}
        activeClassName='bg-primary md:py-2 md:px-3 p-2 rounded-full'
        containerClassName='w-fit'
      />
    </div>
  );
};
