import { Suspense } from 'react';

import { Product } from '@/modules';
import { Actions } from '@tot/core';
import { generateMetadata as buildMetadata } from '@/helpers';
import { CarouselThumbnailSkeleton } from '@/common/skeleton/product';

export async function generateMetadata({ params }: { params: Promise<{ slug: Array<string> }> }) {
  const { slug } = await params;
  const { data, validationErrors, serverError } =
    (await Actions.graph.products.getProductBySlug({
      slug: slug.at(-1) || '',
    })) ?? {};
  const product = data?.data;

  if (product) {
    return buildMetadata({
      title: product.seoInfo?.pageTitle || product.name,
      description: product.description,
      openGraph: {
        title: product.seoInfo?.pageTitle || product.name,
        description: product.description,
        images: [{ url: product.imgSrc || '' }],
      },
    });
  }
}

interface Props {
  params: Promise<{ slug: string; locale: string }>;
  searchParams: Promise<any>;
}

const page = async ({ params }: Props) => {
  const { slug, locale } = await params;
  const _slug = slug.at(-1) ?? '';
  return (
    <Suspense fallback={<CarouselThumbnailSkeleton />}>
      <Product.SSR.ProductDetails slug={_slug} locale={locale} />
    </Suspense>
  );
};

export default page;
