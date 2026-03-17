import React from 'react';
import { fetchProductsByCategory } from '../../../helpers/products';
import { ProductCard } from '../ProductCard';
import { Carousel, CarouselContent, CarouselItem } from '../../../../common';
import { getTranslations } from 'next-intl/server';
import { GDTO } from '@tot/core';
import { cn } from '../../../../utils';

export const ProductsCarousel = async ({
  products,
  searchParams,
  locale,
}: {
  products?: Array<GDTO.IProductDTO>;
  searchParams?: any;
  locale: 'ar' | 'en';
}) => {
  if (searchParams) {
    const { data } = await fetchProductsByCategory({
      searchParams,
      locale,
    });
    const t = await getTranslations('list');
    return data?.data?.items?.length !== 0 ? (
      <Carousel
        opts={{
          align: 'start',
          loop: false,
          direction: locale === 'en' ? 'ltr' : 'rtl',
        }}
        className="py-6"
      >
        <CarouselContent className="w-full min-w-full">
          {data?.data?.items?.map(product => (
            <CarouselItem
              key={product.id}
              className={cn(
                ' md:basis-1/2  xl:basis-1/4  flex items-center gap-4 py-2.5',
                data?.data?.items && data?.data?.items?.length > 2 && 'basis-[calc(100%/1.2)]',
              )}
            >
              <ProductCard data={product} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    ) : (
      <div className="min-h-[467px] lg:min-h-[582px] flex justify-center items-center">{t('emptyList')}</div>
    );
  } else if (products) {
    return (
      <Carousel
        opts={{
          align: 'start',
          loop: false,
          direction: locale === 'en' ? 'ltr' : 'rtl',
        }}
        className="py-6"
      >
        <CarouselContent className="w-full min-w-full">
          {products.map(product => (
            <CarouselItem
              key={product.id}
              className={cn(
                ' md:basis-1/2  xl:basis-1/4  flex items-center gap-4 py-2.5',
                products && products.length > 2 && 'basis-[calc(100%/1.2)]',
              )}
            >
              <ProductCard data={product} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    );
  } else {
    return null;
  }
};
