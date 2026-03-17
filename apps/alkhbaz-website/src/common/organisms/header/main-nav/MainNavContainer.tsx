'use client';
import React, { memo, useEffect } from 'react';
import { signOut, useSession } from 'next-auth/react';
import { useLocale, useTranslations } from 'next-intl';

import { Button, Image, useLoader, useQueryParams } from '@tot/ui';
import { Link, useRouter, usePathname } from '@navigation';
import { SearchTrigger } from '../../search/SearchTrigger';
import { SearchModal } from '../../search/SearchModal';
import { AccountManager } from '@/ecommerce/modules/account';
import { CartManagerModule } from '@/ecommerce/modules/cart/CartManagerModule';
import { useSearchParams } from 'next/navigation';

const MainNavContainerComp = ({
  children,
  categories,
  suggestProducts,
  deliveryDate,
}: {
  children: React.ReactNode;
  suggestProducts: React.ReactNode;
  categories?: React.ReactNode;
  deliveryDate: string;
}) => {
  const { createQueryFromObject } = useQueryParams();
  const t = useTranslations('locationModal');
  const { data: session } = useSession();
  const { hideLoader, showLoader } = useLoader();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams()?.toString();

  const buildUrl = () => {
    if (session?.isAuthorized) {
      router.push('/profile/wishlist');
    } else {
      createQueryFromObject({ auth: 'login' });
    }
  };

  const onLogout = async () => {
    showLoader();
    await signOut({ callbackUrl: '/' });
    hideLoader();
  };
  const [open, setOpen] = React.useState<{
    state: boolean;
    type: 'searchModal' | 'cartSheet' | null;
  }>({
    state: false,
    type: null,
  });

  const locale = useLocale();

  useEffect(() => {
    const handlePathChange = () => {
      if (open.state && open.type) {
        setOpen({ state: false, type: null });
      }
    };

    handlePathChange();
  }, [pathname, searchParams]);

  return (
    <div className='border-b border-[#2114521A] h-[70px] lg:h-[114px] flex items-center'>
      <div className='grid grid-cols-2 lg:grid-cols-3 items-center container'>
        <div className='hidden lg:flex items-center gap-4'>
          <AccountManager
            locale={locale}
            template={{
              option: 'mini',
              variant: {
                option: 'profileModal',
                props: {
                  onLogout,
                  session,
                  t,
                },
              },
            }}
          />
          <CartManagerModule
            template={{
              option: 'mini',
              variant: {
                option: 'cartMiniHeader',
                props: {
                  setOpen: (state: boolean) => setOpen({ state, type: state ? 'cartSheet' : null }),
                },
              },
            }}
            locale={locale}
          />
          <Button
            onClick={buildUrl}
            aria-label='favorites'
            variant='ghost'
            className='flex lg:justify-center p-0'
          >
            <Image
              width={24}
              height={24}
              src={'/images/navbar/icons/heart.svg'}
              alt='Favorites'
              className='cursor-pointer'
            />
          </Button>
          <SearchTrigger
            setOpen={(state: boolean) => setOpen({ state, type: state ? 'searchModal' : null })}
          />
        </div>
        <div className='flex md:justify-center w-full'>
          <Link href='/' className='w-fit ps-4' prefetch={true}>
            <Image
              width={86}
              height={70}
              alt='alkhbaz logo'
              src={'https://alkhbaz.totplatform.net/assets/website/footer/logo.svg'}
              className='h-[38px] w-[47px] lg:w-[86px] lg:h-[70px]'
            />
          </Link>
        </div>
        <div className='flex relative justify-end'>{children}</div>
      </div>
      <SearchModal
        open={open.state && open.type === 'searchModal'}
        setOpen={(state: boolean) => setOpen({ state, type: state ? 'searchModal' : null })}
        categories={categories}
      />
      <CartManagerModule
        template={{
          option: 'mini',
          variant: {
            option: 'cartSheetSidebar',
            props: {
              open: open.state && open.type === 'cartSheet',
              setOpen: (state: boolean) => setOpen({ state, type: state ? 'cartSheet' : null }),
              suggestProducts,
              deliveryDate,
            },
          },
        }}
        locale={locale}
      />
    </div>
  );
};

export const MainNavContainer = memo(MainNavContainerComp);
