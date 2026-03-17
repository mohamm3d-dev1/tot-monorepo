import { GDTO } from '@tot/core';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../../common';
import { cn } from '../../../../utils';
import { ProductsCarousel } from './ProductsCarousel';

interface IProductsSectionProps {
  className?: string;
  categories?: Array<GDTO.ICategoryDTO>;
  products: Array<GDTO.IProductDTO>;
  locale?: string;
}
export const ProductsSection = (props: IProductsSectionProps) => {
  const { categories, locale, products } = props;
  if (categories && categories.length > 0)
    return (
      <Tabs
        defaultValue={categories?.at(0)?.id}
        className={cn('flex flex-col items-center w-full')}
        dir={locale === 'ar' ? 'rtl' : 'ltr'}
      >
        <TabsList
          className={`flex gap-4 lg:gap-10 w-full justify-start lg:justify-center overflow-x-auto max-w-full scrollbar-hide`}
        >
          {categories?.map((categories, index) => (
            <TabsTrigger
              className="shrink-0 capitalize cursor-pointer p-0 !shadow-none text-lg data-[state=active]:text-primary border-transparent font-bold border-b-2  data-[state=active]:border-primary rounded-none"
              key={index}
              value={categories?.id ?? ''}
            >
              {categories?.seoInfo?.pageTitle || categories?.name}
            </TabsTrigger>
          ))}
        </TabsList>
        {categories.map((category, index) => (
          <TabsContent key={index} value={category?.id} className="w-full">
            <ProductsCarousel
              searchParams={{
                categoriesId: category?.id,
              }}
              locale={locale as 'ar' | 'en'}
            />
          </TabsContent>
        ))}
      </Tabs>
    );
  else if (categories && categories.length === 1)
    return (
      <ProductsCarousel
        searchParams={{
          categoriesId: categories.at(0)?.id,
        }}
        locale={locale as 'ar' | 'en'}
      />
    );
  else if (products) return <ProductsCarousel locale={locale as 'ar' | 'en'} searchParams={products} />;
  else return null;
};
