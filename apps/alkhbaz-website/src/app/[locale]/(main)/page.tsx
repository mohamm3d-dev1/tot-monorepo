import { Suspense } from 'react';

import { Home } from '@/modules';
import { Hero } from '@/common/organisms/Hero';
import { generateMetadata } from '@/helpers/generateMetadata';
import { DownloadBanner } from '@/common/organisms/download-banner/DownloadBanner';
import { ComposedCalloutCards, FeatureHighlights, TwoCalloutCards } from '@/common';
import { TryOurNewProduct } from '@/common/organisms/try-our-new-product/TryOurNewProduct';
import { ReserveAndDeliver } from '@/common/organisms/reserve-and-deliver/ReserveAndDeliver';
import { TwoAnimationCarousel } from '@/common/organisms/two-animation-carousel/TwoAnimationCarousel';

import { AlignedProductsCarouselSkeleton } from '@/common/skeleton/product';
import { loadDataJson } from '@/libs/dataHandler';

interface HomeProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<any>;
}

export const metadata = generateMetadata({
  title: 'Home | Alkhbaz',
  description:
    'Welcome to Alkhbaz, your premier destination for fresh, handcrafted pastries. Discover delicious baked goods, artisan breads, and sweet treats made daily with the finest ingredients.',
  keywords: [
    'home',
    'Alkhbaz',
    'bakery',
    'pastries',
    'fresh bread',
    'artisan bakery',
    'desserts',
    'baked goods',
    'pastry shop',
    'sweets',
  ],
  openGraph: {
    title: 'Home - Alkhbaz',
    description:
      "Explore Alkhbaz's selection of fresh pastries, artisan breads, and handcrafted desserts. Experience quality baking with traditional recipes and modern flavors.",
  },
  twitter: {
    title: 'Home - Alkhbaz',
    description:
      "Explore Alkhbaz's selection of fresh pastries, artisan breads, and handcrafted desserts. Experience quality baking with traditional recipes and modern flavors.",
  },
});

const Page = async ({ params, searchParams }: HomeProps) => {
  const locale = (await params).locale as 'en' | 'ar';
  const searchParam = await searchParams;
  const [home] = await loadDataJson<any>(['home.json']);

  return (
    <>
      <Hero sections={home[locale].carousel} />
      <FeatureHighlights
        data={{ ...home[locale].whyChooseUs, wrapperClassName: ' pt-4 lg:py-10' }}
      />
      <Suspense fallback={<AlignedProductsCarouselSkeleton />}>
        <Home.SSR.BestDiscounts
          searchParams={searchParam}
          data={home[locale].bestDiscounts}
          locale={locale}
        />
      </Suspense>
      {/* <TwoAnimationCarousel
        data={home[locale].twoCarousels.items}
        backGroundImage={home[locale].twoCarousels.backGroundImage}
      /> */}
      <ReserveAndDeliver data={home[locale].reserveAndDeliver} />
      <Suspense fallback={<AlignedProductsCarouselSkeleton />}>
        <Home.SSR.MostSeller
          searchParams={searchParam}
          data={home[locale].mostSeller}
          locale={locale}
        />
      </Suspense>
      {/* <TryOurNewProduct data={home[locale].tryOurNewProduct} /> */}

      <ComposedCalloutCards locale={locale} />

      <Suspense fallback={<AlignedProductsCarouselSkeleton />}>
        <Home.SSR.RecentlyArrived
          searchParams={searchParam}
          data={home[locale].recentlyArrived}
          locale={locale}
        />
      </Suspense>
      <TwoCalloutCards data={home[locale].twoBanners} />
      {/* <DownloadBanner data={home[locale].downloadBanner} wrapperClassName='py-4 lg:py-8' /> */}
    </>
  );
};

export default Page;
