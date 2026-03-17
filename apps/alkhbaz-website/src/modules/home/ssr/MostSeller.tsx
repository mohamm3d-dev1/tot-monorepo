import { env } from '@tot/core';
import { SSRHandler } from '@/ecommerce/modules/product/lib';

import { MostSeller as CSRMostSeller } from '../csr';

export const MostSeller = async ({
  searchParams,
  data,
  locale,
}: {
  searchParams: any;
  data: {
    title: string;
    displayAllButton: string;
  };
  locale: string;
}) => {
  const res = await SSRHandler.getProductsByCategorySlug(
    {
      catalogId: env.CATALOG_ID,
      slug: 'best-seller',
    },
    {},
  );

  if (!res?.data?.data?.items?.length) return null;

  return (
    <CSRMostSeller
      data={{
        items: res?.data?.data!,
        displayAllButton: data.displayAllButton,
        title: data.title,
      }}
      catalogId={env.CATALOG_ID}
      locale={locale}
      deliveryDate={env.DP_DELIVERY_DATE_NAME}
    />
  );
};
