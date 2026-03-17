import { env } from '@tot/core';
import { SSRHandler } from '@/ecommerce/modules/product/lib';

import { RecentlyArrived as CSRRecentlyArrived } from '../csr';

export const RecentlyArrived = async ({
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
      slug: 'new-arrivals',
    },
    {},
  );

  if (!res?.data?.data?.items?.length) return null;

  return (
    <CSRRecentlyArrived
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
