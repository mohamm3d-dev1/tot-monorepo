'use client';
import { useSession } from 'next-auth/react';

import { Title } from '@/common';
import { env, GDTO } from '@tot/core';
import { useQueryParams } from '@tot/ui';
import { Link, useRouter } from '@navigation';
import { ProductManager } from '@/ecommerce/modules/product';
import { useTranslations } from 'next-intl';

export const ProductsMayLikeWithTitle = ({
  locale,
  items,
  deliveryDate,
}: {
  locale: string;
  items: GDTO.IProductConnectionDTO;
  deliveryDate: string;
}) => {
  const { createQueryFromObject } = useQueryParams();
  const { data: session } = useSession();
  const t = useTranslations('cart');
  const router = useRouter();

  return (
    <div className='flex flex-col py-8 container'>
      <Title title={t('mayLike')} />

      <ProductManager
        template={{
          option: 'carousel',
          variant: {
            option: 'alignedProduct',
            props: {
              onBuyNow() {
                router.push('/checkout');
              },
              link: {
                linkTag: Link,
                href(product) {
                  return `/product/${product?.slug}`;
                },
              },
              t: t,
              deliveryDate: deliveryDate,
              params: {
                skip: 0,
                take: 5,
                sort: 'modifiedDate:desc',
                priceRange: { from: '0' },
              },
              dataSource: items,
              isSelfFetch: false,
              isAuthenticated: session?.isAuthorized ?? false,
              onNonUser: () => {
                createQueryFromObject({ auth: 'login' });
              },
            },
          },
        }}
        locale={locale}
      />
    </div>
  );
};
