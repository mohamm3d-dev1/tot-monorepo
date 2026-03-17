'use client';

import { GDTO } from '@tot/core';
import { useEffect, useMemo, useState } from 'react';
import { ProductComponentProps, TProductsParams } from '../../lib';

import { LoadMoreButton, ProductCardO1 } from '@/common';
import { EmptyList } from './blocks';
import { Link, useRouter } from '@navigation';
import { useTranslations } from 'next-intl';
import { useQueryParams } from '@tot/ui';
import { discountBadge, GetComponentProps } from '@/helpers';
import { ProductListSkeleton } from '@/common/skeleton/product';

type ProductListProps = ProductComponentProps & {
  deliveryDate: string;
  params: TProductsParams;
  dataSource?: GDTO.IProductConnectionDTO;
  searchParams: any;
  isSelfFetch?: boolean;
  session: any | null;
  catalogId?: string;
  blocks?: {
    loadMoreBtnProps?: GetComponentProps<typeof LoadMoreButton>;
    productCard01Props?: GetComponentProps<typeof ProductCardO1>;
  };
};

export const ProductList = ({
  getAllProducts,
  isLoading,
  dataSource,
  params,
  locale,
  deliveryDate,
  session,
  isSelfFetch,
  catalogId,
  searchParams,
  blocks,
}: ProductListProps) => {
  const [products, setProducts] = useState<GDTO.IProductConnectionDTO>();
  const router = useRouter();
  const t = useTranslations('productCarousel');
  const { createQueryFromObject } = useQueryParams();
  const facetsFilter = useMemo(() => {
    if (!searchParams?.filter || !catalogId) {
      return undefined;
    }

    return [
      {
        facet: {
          name: '__outline_named',
          label: 'Categories',
          facetType: 'TERMS',
          terms: searchParams.filter.split(',').map(
            (term: string) =>
              ({
                term: `${catalogId}/${term}`,
                isSelected: true,
                label: term.split('___').at(-1),
              }) as GDTO.IFacetTermTypeDTO,
          ),
        } as GDTO.ITermFacetDTO,
      },
    ];
  }, [searchParams?.filter, catalogId]);

  useEffect(() => {
    if (isSelfFetch) {
      getAllProducts(
        { ...params, facets: facetsFilter, subTree: catalogId },
        {
          onSuccess(data) {
            setProducts(data);
          },
        },
      );
    }
    // Only depend on dataSource to prevent re-fetching
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSelfFetch]);

  if (isLoading) {
    return <ProductListSkeleton />;
  }
  const items = dataSource?.items ? dataSource?.items : (products?.items ?? []);
  return (
    <>
      {items && items.length === 0 && <EmptyList />}
      <div className='flex flex-col gap-5'>
        <div className='grid grid-cols-2 lg:grid-cols-3 gap-4'>
          {items?.map((item) => (
            <div className='col-span-[1.5] lg:col-span-1' key={item?.id}>
              <ProductCardO1
                product={item}
                noImgSrc='/images/no-image.webp'
                locale={locale}
                link={{
                  linkTag: Link,
                  href(product) {
                    return `/product/${product?.slug}`;
                  },
                }}
                onRedirect={() => router.push('/checkout')}
                deliveryDate={deliveryDate}
                badges={[
                  {
                    text: {
                      text: item.isInInventory ? t('inStock') : t('outOfStock'),
                      className: item.isInInventory
                        ? 'text-white bg-success px-2 rounded'
                        : 'text-white bg-secondary px-2 rounded',
                    },
                    position: 'top-right',
                  },
                  ...(discountBadge(item, t) as any),
                ]}
                wishList={{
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
                  isAuthenticated: session?.isAuthorized ?? false,
                  onNonUser() {
                    createQueryFromObject({ auth: 'login' });
                  },
                  position: 'bottom-left',
                  size: 'lg',
                }}
                {...blocks?.productCard01Props}
              />
            </div>
          ))}
        </div>
        <div className='w-full flex justify-center'>
          <LoadMoreButton
            totalCount={
              dataSource?.totalCount ? dataSource?.totalCount : (products?.totalCount ?? 0)
            }
            text={t('loadMore')}
            itemsPerPage={12}
            {...blocks?.loadMoreBtnProps}
          />
        </div>
      </div>
    </>
  );
};
