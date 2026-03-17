import { memo, Suspense } from 'react';
import { redirect } from '@/i18n/navigation';
import { getLocale } from 'next-intl/server';
import { SSRHandler } from '@/ecommerce/modules/fullfillment';
import { GlobalSearchCategories } from '@/common/molecules/GlobalSearchCategories';
import { getServerAuthSession } from '@/auth';

import { LocationContainer } from './location/LocationContainer';
import { MainNavContainer } from './MainNavContainer';
import { CartSuggestProducts } from '../../cart/CartSuggestProducts';
import { env } from '@tot/core';
import { CategoriesListSkeleton } from '@/common/skeleton';

const MainNavComponent = async () => {
  const session = await getServerAuthSession();
  const locale = await getLocale();
  const result = await SSRHandler.getFulfillmentCenters(
    { take: 1000 },
    {
      onServerError() {
        return redirect({ locale, href: '/404' });
      },
      onValidationError() {
        return redirect({ locale, href: '/404' });
      },
    },
  );
  const isSelectedInventory = !!session?.selectedInventory;
  return (
    <MainNavContainer
      deliveryDate={env.DP_DELIVERY_DATE_NAME}
      categories={
        <Suspense fallback={<CategoriesListSkeleton />}>
          <GlobalSearchCategories locale={locale} />
        </Suspense>
      }
      suggestProducts={<CartSuggestProducts locale={locale} searchParams={{}} />}
    >
      <LocationContainer
        fulFillmentCenters={result?.data?.data}
        isSelectedInventory={isSelectedInventory}
      />
    </MainNavContainer>
  );
};

export const MainNav = memo(MainNavComponent);
