'use client';
import { useLocale, useTranslations } from 'next-intl';
import { Mail, MapPin, Phone, Store } from 'lucide-react';

import { FulFillmentManager } from '@/ecommerce/modules/fullfillment';
import { Breadcrumb, DownloadBanner, Title } from '@/common';
import { Link } from '@navigation';
import { GDTO } from '@tot/core';
import { Button } from '@tot/ui';

export const OurBranches = ({ data }: { data: Array<GDTO.IFulfillmentCenterDTO> }) => {
  const t = useTranslations('ourBranches');
  const locale = useLocale();
  const items = [
    {
      title: t('home'),
      url: '/',
      active: false,
    },
    {
      title: t('alkhbazBranches'),
      url: '',
      active: true,
    },
  ];

  return (
    <div className='flex flex-col gap-5 my-6'>
      <Breadcrumb linkTag={Link} items={items} />
      <Title title={t('alkhbazBranches')} className='text-center' />
      <div className='grid md:grid-cols-3 grid-cols-1 gap-5'>
        {data.map((item, index) => (
          <FulFillmentManager
            key={index}
            locale={locale}
            template={{
              option: 'card',
              variant: {
                option: 'option1',
                props: {
                  content: {
                    items: [
                      {
                        item: item.address?.line1 ?? '',
                        icon: {
                          src: MapPin,
                          alt: 'location',
                          className: 'text-primary',
                        },
                      },
                      {
                        item: item.address?.phone ?? '',
                        icon: {
                          src: Phone,
                          alt: 'Phone',
                          className: 'text-primary',
                        },
                      },
                      {
                        item: item.address?.email ?? '',
                        icon: {
                          src: Mail,
                          alt: 'Mail',
                          className: 'text-primary',
                        },
                      },
                    ],
                  },
                  title: {
                    title: item.name ?? '',
                    icon: {
                      src: Store,
                      alt: 'store',
                      className: 'text-primary',
                    },
                  },
                  footer: (
                    <div className='w-full flex justify-center items-end h-full'>
                      <Button aria-label='location' asChild>
                        <Link
                          href={`https://www.google.com/maps?q=${item?.geoLocation}`}
                          target='_blank'
                          className='w-full h-auto py-2 mt-3 text-md rounded-xl bg-primary text-white hover:bg-primary/80 flex justify-center max-w-[80%]'
                          prefetch={true}
                        >
                          <p>{t('viewBranch')}</p>
                          <MapPin className='w-6 h-6' />
                        </Link>
                      </Button>
                    </div>
                  ),
                },
              },
            }}
          />
        ))}
      </div>
      {/* <DownloadBanner data={downloadBannerData[locale as 'ar' | 'en'].downloadBanner} /> */}
    </div>
  );
};
