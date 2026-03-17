'use client';

import { useTranslations } from 'next-intl';

import { AlienedPaginationCarousel } from '@/common';
import { GDTO } from '@tot/core';

import { ProductCardO1 } from '../product-cards';
import { discountBadge } from '@/helpers/utils';

export const AlienedPaginationProductsCarousel = ({
  items,
  locale,
  link,
  deliveryDate,
  isAuthenticated,
  onNonUser,
  onBuyNow,
}: {
  items: Array<GDTO.IProductDTO>;
  locale: string;
  link: {
    linkTag: any;
    className?: string;
    href: (product: GDTO.IProductDTO) => string;
  };
  t: any;
  deliveryDate: string;
  onNonUser: () => void;
  isAuthenticated: boolean;
  onBuyNow: () => void;
}) => {
  const t = useTranslations('productCarousel');

  return (
    <div className='mt-4 lg:mt-8'>
      <AlienedPaginationCarousel
        carouselContent={{ className: 'lg:-ml-4 -ml-2' }}
        carouselItem={{
          className: 'basis-1/2 md:basis-[40%] lg:basis-[30%] xl:basis-1/4 xl:pl-4 pl-2',
        }}
        carousel={{ className: 'w-full' }}
        locale={locale}
        pagination={{}}
        config={{
          opts: { direction: locale === 'ar' ? 'rtl' : 'ltr', loop: false },
        }}
        slide={{
          wrapperClassName: 'flex items-center justify-center gap-1 lg:gap-2 mt-7 mb-3',
          className: `size-1.5 lg:size-3 rounded-full transition-all duration-200 bg-primary/30 hover:bg-primary`,
          activeClassName: 'bg-primary w-3 lg:w-6',
        }}
        items={items?.map((item, idx) => (
          <ProductCardO1
            product={item}
            key={item?.id ?? idx}
            wrapperClassName='w-full'
            noImgSrc='/images/no-image.webp'
            link={link}
            deliveryDate={deliveryDate}
            onRedirect={onBuyNow}
            badges={[
              {
                wrapperClassName: 'px-0!',
                text: {
                  text: item.isInInventory ? (
                    <div className='flex items-center gap-1 md:gap-2 py-1'>
                      <span className='w-2 h-2 bg-[#208800] rounded-full' />
                      <span className='text-xs'>{t('inStock')}</span>
                    </div>
                  ) : (
                    <div className='flex items-center gap-1 py-1 md:gap-2'>
                      <span className='w-2 h-2 bg-[#AC6502] rounded-full' />
                      <span className='text-xs'>{t('outOfStock')}</span>
                    </div>
                  ),
                  className: item.isInInventory
                    ? 'bg-success-light px-1 md:px-2 rounded text-[#208800]!'
                    : 'bg-warning text-[#AC6502]! px-1 md:px-2 rounded',
                },
                position: 'top-right',
              },
              ...(discountBadge(item, t) as any),
            ]}
            wishList={{
              icon: {
                icon: {
                  src: '/images/home/best-discounts/icons/heart.svg',
                  alt: 'add to wishlist',
                },
                activeIcon: {
                  src: '/images/home/best-discounts/icons/active-heart.svg',
                  alt: 'remove from wishlist',
                },
              },
              isAuthenticated,
              onNonUser,
              position: 'bottom-left',
              size: 'lg',
            }}
            locale={locale}
          />
        ))}
      />
    </div>
  );
};
