'use client';
import { useLocale } from 'next-intl';
import { useTranslations } from 'use-intl';
import { signOut, useSession } from 'next-auth/react';

import { Link } from '@/i18n/navigation';
import { Image, useLoader } from '@tot/ui';
import { AccountManager } from '@/ecommerce/modules/account';
import { AuthHeader } from './header/AuthHeader';

export const MiniHeader = () => {
  const t = useTranslations('locationModal');
  const { data: session } = useSession();
  const { hideLoader, showLoader } = useLoader();
  const locale = useLocale();
  const onLogout = async () => {
    showLoader();
    await signOut({ callbackUrl: '/' });
    hideLoader();
  };
  return (
    <div className='bg-light py-4'>
      <div className='flex justify-between items-center container'>
        <Link href='/' className=' w-fit'>
          <Image
            width={86}
            height={70}
            alt='alkhbaz logo'
            src={'https://alkhbaz.totplatform.net/assets/website/footer/logo.svg'}
            className='h-[38px] w-[47px] lg:w-[86px] lg:h-[70px]'
          />
        </Link>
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
        <AuthHeader locale={locale} />
      </div>
    </div>
  );
};
