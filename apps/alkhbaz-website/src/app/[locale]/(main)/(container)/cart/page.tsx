import { Metadata } from 'next';

import { Cart } from '@/modules';
import { Suspense } from 'react';
import { AlignedProductsCarouselSkeleton } from '@/common/skeleton/product';

export const metadata: Metadata = {
  title: 'Cart',
  description: 'Cart',
};

const Page = async ({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<any>;
}) => {
  const { locale } = await params;
  const searchParam = await searchParams;

  return (
    <>
      <Suspense fallback={<div>Loading...</div>}>
        <Cart.SSR.Cart locale={locale} />
      </Suspense>
      <Suspense fallback={<AlignedProductsCarouselSkeleton />}>
        <Cart.SSR.ProductsMayLike locale={locale} searchParams={searchParam} />
      </Suspense>
    </>
  );
};

export default Page;
