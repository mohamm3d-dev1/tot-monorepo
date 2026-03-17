'use client';
import { useLocale, useTranslations } from 'next-intl';

import { LoadMoreButton, ProductCardO1 } from '@/common';
import { GDTO } from '@tot/core';
import { EmptyList } from './EmptyList';
import { Link, useRouter } from '@navigation';
import { discountBadge } from '@/helpers/utils';
import { useSession } from 'next-auth/react';
import { useQueryParams } from '@tot/ui';

export const List = ({
  items,
  totalCount,
  deliveryDate,
}: {
  items: Array<GDTO.IProductDTO>;
  totalCount: number;
  deliveryDate: string;
}) => {
  const locale = useLocale();
  const { data: session } = useSession();
  const router = useRouter();
  const t = useTranslations('productCarousel');
  const { createQueryFromObject } = useQueryParams();
  return (
    <>
      {items && items.length === 0 && <EmptyList />}
      <div className='flex flex-col gap-5'>
        <div className='grid grid-cols-2 md:grid-cols-3 gap-4'>
          {items?.map((item) => (
            <div className='col-span-3 md:col-span-1' key={item?.id}>
              <ProductCardO1
                product={item}
                noImgSrc='/images/no-image.webp'
                locale={locale}
                link={{
                  linkTag: Link,
                  href(product) {
                    return `/product/${product?.slug}`;
                  },
                }}
                onRedirect={() => router.push('/checkout')}
                deliveryDate={deliveryDate}
                badges={[
                  {
                    text: {
                      text: item.isInInventory ? t('inStock') : t('outOfStock'),
                      className: item.isInInventory
                        ? 'text-white bg-success px-2 rounded'
                        : 'text-white bg-secondary px-2 rounded',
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
                  isAuthenticated: session?.isAuthorized ?? false,
                  onNonUser() {
                    createQueryFromObject({ auth: 'login' });
                  },
                  position: 'bottom-left',
                  size: 'lg',
                }}
              />
            </div>
          ))}
        </div>
        <div className='w-full flex justify-center'>
          <LoadMoreButton totalCount={totalCount} text={t('loadMore')} itemsPerPage={12} />
        </div>
      </div>
    </>
  );
};
