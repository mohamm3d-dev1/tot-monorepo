'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Image } from '@tot/ui';
import { usePathname, useRouter } from '@navigation';
import React from 'react';
import { MenuDrawer } from '../sidebar/MenuDrawer';
import { MobBottomNav } from './MobBottomNav';
import { SearchDrawer } from '../search/SearchDrawer';
import { CartManagerModule } from '@/ecommerce/modules/cart';
import { TNavMenu } from '@/ecommerce/modules/menu/lib';

export const MobBottomNavWrapper = ({
  suggestProducts,
  deliveryDate,
  items,
  categories,
  sidebarData,
}: {
  suggestProducts: React.ReactNode;
  deliveryDate: string;
  items?: TNavMenu[];
  categories: React.ReactNode;
  sidebarData: any;
}) => {
  const t = useTranslations('bottomNav');
  const router = useRouter();
  const locale = useLocale() as 'en' | 'ar';

  const pathname = usePathname();

  const [open, setOpen] = React.useState<{
    state: boolean;
    type: 'menuDrawer' | 'searchDrawer' | 'cartDrawer' | null;
  }>({
    state: false,
    type: null,
  });

  const data = [
    <button
      key='1'
      onClick={() => router.push('/')}
      className={`flex flex-col items-center justify-center gap-1 ${pathname === '/' ? 'text-primary font-bold' : ''}`}
    >
      <Image src={'/images/bottom-nav/home.svg'} alt={t('home')} />
      <span className='text-sm text-[#151515]'>{t('home')}</span>
    </button>,
    <button
      key='2'
      onClick={() => setOpen({ state: true, type: 'searchDrawer' })}
      className='flex flex-col items-center justify-center gap-1'
    >
      <Image src={'/images/bottom-nav/search.svg'} alt={t('search')} />
      <span className='text-sm text-[#151515]'>{t('search')}</span>
    </button>,
    <button
      key='3'
      onClick={() => setOpen({ state: true, type: 'cartDrawer' })}
      className='flex bg-primary size-[60px] rounded-full outline-2 outline-[#21145266] -mt-[41px] flex-col items-center justify-center gap-1'
    >
      <Image src={'/images/bottom-nav/cart.svg'} alt={t('cart')} />
    </button>,
    <button
      key='4'
      onClick={() => router.push('/profile/wishlist')}
      className={`flex flex-col items-center justify-center gap-1 ${pathname === '/profile/wishlist' ? 'text-primary font-bold' : ''}`}
    >
      <Image src={'/images/bottom-nav/heart.svg'} alt={t('favourite')} />
      <span className='text-sm text-[#151515]'>{t('favourite')}</span>
    </button>,
    <button
      key='5'
      onClick={() => setOpen({ state: true, type: 'menuDrawer' })}
      className='flex flex-col items-center justify-center gap-1'
    >
      <Image src={'/images/bottom-nav/menu.svg'} alt={t('more')} />
      <span className='text-sm text-[#151515]'>{t('more')}</span>
    </button>,
  ];

  return (
    <div className='w-full print:hidden'>
      <MobBottomNav data={data} />
      <SearchDrawer
        open={open.state && open.type === 'searchDrawer'}
        setOpen={(state: boolean) => setOpen({ state, type: state ? 'searchDrawer' : null })}
        categories={categories}
      />
      <CartManagerModule
        locale={locale}
        template={{
          option: 'mini',
          variant: {
            option: 'drawer',
            props: {
              open: open.state && open.type === 'cartDrawer',
              setOpen: (state: boolean) => setOpen({ state, type: state ? 'cartDrawer' : null }),
              suggestProducts: suggestProducts,
              deliveryDate,
            },
          },
        }}
      />
      <MenuDrawer
        data={sidebarData[locale]}
        open={open.state && open.type === 'menuDrawer'}
        setOpen={(state: boolean) => setOpen({ state, type: state ? 'menuDrawer' : null })}
        items={items}
      />
    </div>
  );
};
