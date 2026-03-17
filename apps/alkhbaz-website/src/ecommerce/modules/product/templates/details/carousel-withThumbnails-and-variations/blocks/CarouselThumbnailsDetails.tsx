'use client';

import { CarouselWithThumbnails } from '@/common';
import { discountBadge, GetComponentProps } from '@/helpers';
import { GDTO } from '@tot/core';

type ICarouselDetailsProps = {
  itemData?: GDTO.IProductDTO;
  locale: string;
  t: any;
  blocks?: {
    carouselWithThumbnailsProps?: GetComponentProps<typeof CarouselWithThumbnails>;
  };
  overlay?: React.ReactNode;
};
export const CarouselThumbnailsDetails = ({
  itemData,
  locale,
  t,
  blocks,
  overlay,
}: ICarouselDetailsProps) => {
  return (
    <CarouselWithThumbnails
      mainImage={{
        src: itemData?.imgSrc ?? '/images/no-image.webp',
      }}
      thumbnails={{
        items: itemData?.images
          ? itemData.images.map((image) => image.url ?? '')
          : itemData?.imgSrc
            ? [itemData.imgSrc]
            : [],
      }}
      overlay={overlay}
      badges={[
        {
          text: {
            text: itemData?.isInInventory ? (
              <div className='flex items-center gap-1 md:gap-2 py-1'>
                <span className='w-2 h-2 bg-success rounded-full' />
                <span className='text-xs'>{t('inStock')}</span>
              </div>
            ) : (
              <div className='flex items-center gap-1 py-1 md:gap-2'>
                <span className='w-2 h-2 bg-[#AC6502] rounded-full' />
                <span className='text-xs'>{t('outOfStock')}</span>
              </div>
            ),
            className: itemData?.isInInventory
              ? 'bg-success-light px-1 md:px-2 rounded text-[#208800]!'
              : 'bg-warning text-[#AC6502]! px-1 md:px-2 rounded',
          },
          position: 'top-right',
        },
        ...(discountBadge(itemData!, t) as any),
      ]}
      locale={locale}
      noImage='/images/no-image.webp'
      {...blocks?.carouselWithThumbnailsProps}
    />
  );
};
