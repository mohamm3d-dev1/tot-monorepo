import { env } from '@tot/core';
import { SSRHandler } from '@/ecommerce/modules/product/lib';

import { ProductsMayLikeWithTitle } from '../csr';

export const ProductsMayLike = async ({
  searchParams,
  locale,
}: {
  searchParams: any;
  locale: string;
}) => {
  const res = await SSRHandler.getProductsByCategorySlug(
    {
      catalogId: env.CATALOG_ID,
      slug: 'you-may-also-like',
    },
    {},
  );

  if (!res?.data?.data) return null;
  else
    return (
      <ProductsMayLikeWithTitle
        deliveryDate={env.DP_DELIVERY_DATE_NAME}
        items={res?.data?.data}
        locale={locale}
      />
    );
};
