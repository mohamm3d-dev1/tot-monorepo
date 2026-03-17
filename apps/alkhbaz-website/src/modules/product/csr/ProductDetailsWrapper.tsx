'use client';

import { Breadcrumb } from '@/common';
import { AlignedProductsCarouselSkeleton } from '@/common/skeleton/product';
import { ProductManager } from '@/ecommerce/modules/product';
import { TResultProductDetails, TResultRelatedProducts } from '@/ecommerce/modules/product/lib';
import { SuggestionProductDetails } from '@/ecommerce/modules/product/templates';

import { GetComponentProps } from '@/helpers';
import { Link } from '@/i18n/navigation';
import { useAppStore, useQueryParams } from '@tot/ui';
import { useSession } from 'next-auth/react';
import { useLocale, useTranslations } from 'next-intl';
import React, { Suspense } from 'react';

type IProductWrapperProps = {
  productId?: string;
  _slug: string;
  deliveryDate: string;
  productDetails?: TResultProductDetails;
  relatedProducts?: TResultRelatedProducts;
  blocks?: {
    productSuggestProps?: GetComponentProps<typeof SuggestionProductDetails>;
  };
};
export const ProductDetailsWrapper = ({
  productDetails,
  _slug,
  deliveryDate,
  productId,
  relatedProducts,
  blocks,
}: IProductWrapperProps) => {
  const locale = useLocale();
  const { data: session } = useSession();
  const { createQueryFromObject } = useQueryParams();
  const t = useTranslations('product');
  const { storeWishlistId } = useAppStore((state) => ({
    storeWishlistId: state.wishlist.default,
  }));

  const isExistedRelatedProducts =
    relatedProducts?.data?.data?.associations?.items &&
    relatedProducts?.data?.data?.associations?.items?.length > 0;

  const breadcrumbItems: { title: string; url: string; active: boolean }[] = [
    {
      title: t('home'),
      url: '/',
      active: false,
    },
  ];

  const categoryTitle = productDetails?.data?.data?.category?.seoInfo?.pageTitle;
  if (categoryTitle) {
    breadcrumbItems.push({
      title: categoryTitle,
      url: '/',
      active: true,
    });
  }

  breadcrumbItems.push({
    title: productDetails?.data?.data?.seoInfo?.pageTitle || t('productDetails'),
    url: '/',
    active: true,
  });
  return (
    <React.Fragment>
      <Breadcrumb items={breadcrumbItems} linkTag={Link} className='mt-4 mb-4 md:mb-4 md:mt-8' />
      <ProductManager
        locale={locale}
        template={{
          option: 'details',
          variant: {
            option: 'carouselWithThumbnailsAndVariations',
            props: {
              params: {
                slug: _slug,
              },
              blocks: {
                productInventoryDetailsProps: {
                  blocks: {
                    WishlistManager: {
                      locale,
                      template: {
                        option: 'mini',
                        variant: {
                          option: 'wishlistIcon',
                          props: {
                            params: {
                              listId: storeWishlistId ?? '',
                              productId: productDetails?.data?.data?.id!,
                            },
                            product: productDetails?.data?.data!,
                            onNonUser: () => {
                              createQueryFromObject({ auth: 'login' });
                            },
                            isAuthenticated: session?.isAuthorized ?? false,
                            icon: {
                              icon: {
                                src: '/images/home/best-discounts/icons/heart.svg',
                                alt: 'add to wishlist',
                              },
                              activeIcon: {
                                src: '/images/home/best-discounts/icons/active-heart.svg',
                                alt: 'remove from wishlist',
                              },
                            },
                          },
                        },
                      },
                    },
                  },
                  t: undefined,
                },
              },
              isSelfFetch: false,
              dataSource: productDetails?.data?.data,
              deliveryDate: deliveryDate,
            },
          },
        }}
      />
      <Suspense fallback={<AlignedProductsCarouselSkeleton />}>
        {productId && isExistedRelatedProducts && (
          <SuggestionProductDetails
            link={'list'}
            deliveryDate={deliveryDate}
            products={relatedProducts?.data?.data?.associations}
            locale={locale}
            session={session}
            {...blocks?.productSuggestProps}
          />
        )}
      </Suspense>
    </React.Fragment>
  );
};
