'use client';

import { Link } from '@navigation';
import { Breadcrumb, DownloadBanner, Title } from '@/common';
import { CareerItemCard } from './CareerItemCard';
import { useTranslations } from 'next-intl';
import React from 'react';
import { NoResult } from './NoResult';

export interface CareerItem {
  title: string;
  subTitle: string;
  experience: string;
}
export interface IBannerDownloader {
  image: string;
  title: string;
  description: string;
  images: {
    src: string;
    alt: string;
    link: string;
  }[];
}
export const List = ({
  data,
  bannerDownloadData,
}: {
  data: CareerItem[];
  bannerDownloadData: IBannerDownloader;
}) => {
  const t = useTranslations('careers');
  const items = [
    {
      title: t('home'),
      url: '/',
      active: false,
    },
    {
      title: t('jobs'),
      url: '',
      active: true,
    },
  ];
  return (
    <div className='flex flex-col gap-6 my-6 md:my-10'>
      <Breadcrumb linkTag={Link} items={items} />
      <Title title={t('jobs')} className='text-center' />
      {data?.length > 0 ? (
        <React.Fragment>
          <h2 className='text-[1.5rem] font-bold leading-1.3'>{t('availableJobs')}</h2>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'>
            {data?.map((career, index) => (
              <CareerItemCard
                linkUrl={`/careers/${career?.title}`}
                key={index}
                title={career?.title}
                experience={career?.experience}
                subTitle={career?.subTitle}
              />
            ))}
          </div>
        </React.Fragment>
      ) : (
        <div className='py-4 md:py-8'>
          <NoResult
            title={t('title')}
            description={t('description')}
            link={{
              children: t('returnToHome'),
              href: '/',
            }}
          />
        </div>
      )}
      {/* <DownloadBanner data={bannerDownloadData} wrapperClassName='py-4 lg:py-8' /> */}
    </div>
  );
};
