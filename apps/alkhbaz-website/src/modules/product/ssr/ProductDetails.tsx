import { redirect } from '@/i18n/navigation';
import { SSRHandler } from '@/ecommerce/modules/product/lib';

import { env } from '@tot/core';
import { GetComponentProps } from '@/helpers';
import { ProductDetailsWrapper } from '../csr/ProductDetailsWrapper';

type IProductDetailsProps = {
  locale: string;
  slug: string;
  blocks?: {
    productDetailsWrapperProps?: GetComponentProps<typeof ProductDetailsWrapper>;
  };
};

export const ProductDetails = async ({ locale, slug, blocks }: IProductDetailsProps) => {
  if (!slug) redirect({ locale, href: '/500' });
  else {
    const _slug = decodeURIComponent(slug);

    const productDetails = await SSRHandler.getProductDetailsBySlug(
      { slug: _slug },
      {
        onServerError() {
          return redirect({ locale, href: '/404' });
        },
        onValidationError() {
          return redirect({ locale, href: '/404' });
        },
      },
    );

    const productId = productDetails?.data?.data?.id;
    if (!productId) {
      return redirect({ locale, href: '/404' });
    }

    const relatedProducts = await SSRHandler.getRelatedProducts(
      {
        productId: productId,
      },
      {
        onServerError(error) {
          return redirect({ locale, href: '/404' });
        },
        onValidationError(error) {
          return redirect({ locale, href: '/404' });
        },
      },
    );
    return (
      <ProductDetailsWrapper
        _slug={_slug}
        productId={productId}
        deliveryDate={env.DP_DELIVERY_DATE_NAME}
        productDetails={productDetails}
        relatedProducts={relatedProducts}
        {...blocks?.productDetailsWrapperProps}
      />
    );
  }
};
