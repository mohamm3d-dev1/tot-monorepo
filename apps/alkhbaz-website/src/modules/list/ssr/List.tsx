import { env, GDTO } from '@tot/core';

import { ProductsListWrapper } from '../csr/ProductsListWrapper';

export const List = async ({
  searchParams,
  locale,
  data,
}: {
  searchParams: any;
  locale: string;
  data?: GDTO.IProductConnectionDTO;
}) => {
  const skip = searchParams?.skip || 0;
  const take = searchParams?.take || 12;

  return (
    <ProductsListWrapper
      catalogId={env.CATALOG_ID}
      deliveryDate={env.DP_DELIVERY_DATE_NAME}
      locale={locale}
      searchParams={searchParams}
      skip={skip}
      take={take}
      data={data}
    />
  );
};
