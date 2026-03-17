import { env } from '@tot/core';
import { Suspense } from 'react';

import { SSRHandler } from '@/ecommerce/modules/product/lib';
import { redirect } from '@/i18n/navigation';
import { List } from '@/modules';
import { CategoriesFilterSkeleton } from '@/common';
import { ProductListSkeleton } from '@/common/skeleton/product';

export const metadata = {
  title: 'Products',
};

interface Props {
  params: Promise<{ locale: string; path: any }>;
  searchParams: Promise<any>;
}
const Page = async ({ params, searchParams }: Props) => {
  const { locale } = await params;
  const search = await searchParams;
  let categoryPath = (await params)?.path;

  categoryPath = decodeURIComponent(categoryPath);
  categoryPath = categoryPath?.split(',') ?? [];

  const skip = search?.skip || 0;
  const take = search?.take || 12;
  const result = await SSRHandler.searchProducts(
    { searchParams: search, catalogId: env.CATALOG_ID, categoryPath: categoryPath },
    {
      onServerError() {
        return redirect({ locale, href: '/404' });
      },
      onValidationError() {
        return redirect({ locale, href: '/404' });
      },
    },
    { skip, take },
  );

  return (
    <div>
      <List.SSR.ListHeader locale={locale} productLength={result?.data?.data?.totalCount ?? 0} />
      <div className='grid grid-cols-12 my-5 gap-6'>
        <div className='col-span-12 md:col-span-3 hidden md:block'>
          <Suspense fallback={<CategoriesFilterSkeleton />}>
            <List.SSR.Categories locale={locale} />
          </Suspense>
        </div>
        <div className='col-span-12 md:col-span-9'>
          <Suspense fallback={<ProductListSkeleton />}>
            <List.SSR.List searchParams={search} locale={locale} data={result?.data?.data} />
          </Suspense>
        </div>
      </div>
    </div>
  );
};

export default Page;
