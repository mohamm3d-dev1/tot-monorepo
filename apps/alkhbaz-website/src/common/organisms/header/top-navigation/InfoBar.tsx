'use client';

import { useSearchParams } from 'next/navigation';

import { ContactFieldComponent } from '@/common/molecules';
import { usePathname, useRouter } from '@navigation';

import { OffersCarousel } from '../carousels';
import { LangSwitcher } from './LangSwitcher';
import { memo } from 'react';

export const InfoBarComponent = ({ locale, data }: { locale: string; data: string[] }) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  return (
    <div className='bg-[#211452] h-8 lg:h-[46px] text-white flex items-center'>
      <div className='items-center grid grid-cols-1 lg:grid-cols-3 container'>
        <ContactFieldComponent
          href='tel:+2001205977776'
          wrapperClassName='hidden lg:flex items-center gap-2 w-fit'
          text={{ text: '+2001205977776' }}
          icon={{
            icon: '/images/navbar/icons/phone.svg',
          }}
        />
        <OffersCarousel locale={locale} items={data} />
        <div className='hidden lg:flex justify-end'>
          <LangSwitcher
            locale={locale}
            onChange={(url, newLocale) => router.push(url, { locale: newLocale })}
            pathname={pathname}
            searchParams={searchParams}
          />
        </div>
      </div>
    </div>
  );
};

export const InfoBar = memo(InfoBarComponent);
