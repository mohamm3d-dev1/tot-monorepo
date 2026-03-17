import { Footer, Header } from '@/common';
import { TotBeta } from '@/common/molecules/TotBeta';

import { CartSuggestProducts } from '@/common/organisms/cart/CartSuggestProducts';
import { env } from '@tot/core';
import { MobBottomNavContainer } from '@/common/organisms/mob-bottom-nav/MobBottomNavContainer';
import { Suspense } from 'react';
import { MenuDrawerSkeleton } from '@/common/organisms/mob-bottom-nav/MobSheetSkeleton';
import { loadDataJson } from '@/libs';

export default async function layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const locale = (await params).locale as 'en' | 'ar';
  const [footer, headerData] = await loadDataJson<any>(['footer.json', 'navbar.json']);
  return (
    <>
      {process.env.ENV_ID === 'beta' && <TotBeta />}
      <Suspense fallback={<MenuDrawerSkeleton />}>
        <MobBottomNavContainer
          suggestProducts={<CartSuggestProducts locale={locale} searchParams={{}} />}
          locale={locale}
        />
      </Suspense>
      <Header data={headerData[locale]} locale={locale} />
      <main>{children}</main>
      <Footer
        data={footer[locale]}
        locale={locale}
        footerCategoriesProps={{
          searchCategoriesFilter: { filter: `is:visible priority_${env.CATALOG_ID}_:0` },
        }}
      />
    </>
  );
}
