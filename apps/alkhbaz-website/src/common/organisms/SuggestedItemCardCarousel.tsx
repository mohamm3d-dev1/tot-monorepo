'use client';

import { memo } from 'react';
import { useLocale } from 'next-intl';
import { CarouselComponent, SuggestedItemCard } from '../molecules';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CartManagerModule } from '@/ecommerce/modules/cart/CartManagerModule';
import { SuggestedItemCardProps } from '../molecules/SuggestedItemCard';

export interface SuggestedItemCardCarouselProps {
  items: SuggestedItemCardProps[];
  title?: string;
  className?: string;
  carouselConfig?: {
    itemsPerView?: {
      mobile?: number;
      tablet?: number;
      desktop?: number;
    };
    showPagination?: boolean;
    showNavigation?: boolean;
  };
}

const SuggestedItemCardCarouselComponent = ({
  items,
  title,
  className = '',
  carouselConfig = {
    itemsPerView: {
      mobile: 2,
      tablet: 3,
      desktop: 4,
    },
    showPagination: true,
    showNavigation: true,
  },
}: SuggestedItemCardCarouselProps) => {
  const locale = useLocale();

  const defaultActionSection = (itemId: string) => (
    <CartManagerModule
      locale={locale}
      template={{
        option: 'mini',
        variant: {
          option: 'addToCartIcon',
          props: {
            'aria-label': 'add to cart',
            className: '',
            params: {
              productId: itemId,
              quantity: 1,
            },
          },
        },
      }}
    />
  );

  return (
    <div className={`bg-warning rounded-xl py-3 px-4 mt-1 md:mt-3 ${className}`}>
      {title && <h2 className='text-lg font-bold text-primary'>{title}</h2>}
      <div className='px-3'>
        <CarouselComponent
          items={items.map((item, index) => (
            <SuggestedItemCard
              key={index}
              image={item.image}
              content={item.content}
              actionSection={item.actionSection || defaultActionSection(item.itemId)}
              wrapperClassName={item.wrapperClassName}
              itemId={item.itemId}
            />
          ))}
          carouselContent={{
            className: 'py-2 md:py-4 px-3 md:px-7',
          }}
          carousel={{
            className: 'w-full',
          }}
          config={{
            opts: {
              direction: locale === 'ar' ? 'rtl' : 'ltr',
              loop: true,
              align: 'start',
            },
            autoScroll: false,
          }}
          pagination={
            carouselConfig.showNavigation
              ? {
                  prev: {
                    buttonClassName:
                      'absolute -left-6 top-1/2 bg-primary/20! p-4! md:p-5! backdrop-blur-xl border-primary/40 border-[0.3]! -translate-y-1/2 w-5 h-5 shadow-none rounded-full p-2 hover:bg-gray-50 z-10',
                    children: (
                      <div>
                        <ChevronLeft className='size-7 text-primary' />
                      </div>
                    ),
                  },
                  next: {
                    buttonClassName:
                      'absolute -right-6 top-1/2 bg-primary/20! p-4! md:p-5! -translate-y-1/2 backdrop-blur-xl border-primary/40 border-[0.3]! w-5 h-5 shadow-none rounded-full p-2 hover:bg-gray-50 z-10',
                    children: (
                      <div>
                        <ChevronRight className='size-7 text-primary' />
                      </div>
                    ),
                  },
                }
              : undefined
          }
          slide={
            carouselConfig.showPagination
              ? {
                  wrapperClassName: 'flex justify-center gap-2',
                  className:
                    'size-2 rounded-full transition-all duration-200 bg-gray-300 hover:bg-primary',
                  activeClassName: 'bg-primary w-6',
                }
              : undefined
          }
        />
      </div>
    </div>
  );
};
export const SuggestedItemCardCarousel = memo(SuggestedItemCardCarouselComponent);
