import { env } from '@tot/core';
import { SSRHandler } from '@/ecommerce/modules/product/lib';

import { BestDiscounts as CSRBestDiscounts } from '../csr';

export const BestDiscounts = async ({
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
      slug: 'best-offers',
    },
    {},
  );

  if (!res?.data?.data?.items?.length) return null;

  return (
    <CSRBestDiscounts
      data={{
        items: res?.data?.data!,
        displayAllButton: data.displayAllButton,
        title: data.title,
      }}
      deliveryDate={env.DP_DELIVERY_DATE_NAME}
      catalogId={env.CATALOG_ID}
      locale={locale}
    />
  );
};
