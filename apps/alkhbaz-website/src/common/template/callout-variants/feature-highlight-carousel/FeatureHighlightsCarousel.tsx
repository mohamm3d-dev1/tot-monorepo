'use client';

import { useLocale } from 'next-intl';

import { FeatureHighlightsCarouselProps } from './types';
import { CarouselComponent, FeatureHighlightsCard } from '@/common';

export const FeatureHighlightsCarousel = ({ items }: FeatureHighlightsCarouselProps) => {
  const locale = useLocale();

  return (
    <div className='flex flex-col gap-4 lg:hidden container relative'>
      <CarouselComponent
        carouselContent={{ className: '-ml-2' }}
        carouselItem={{ className: 'basis-[45%] pl-2' }}
        config={{
          opts: { direction: locale === 'ar' ? 'rtl' : 'ltr', loop: false },
          autoScroll: true,
        }}
        slide={{
          wrapperClassName: 'flex items-center justify-center gap-1 lg:gap-2 mt-4',
          className: `size-1.5 lg:size-3 rounded-full transition-all duration-200 bg-primary/30 hover:bg-primary
          `,
          activeClassName: 'bg-primary w-3 lg:w-6',
        }}
        items={items.map((item, index) => (
          <FeatureHighlightsCard
            key={index}
            imgSrc={item.imgSrc}
            content={item.content}
            button={item.button}
          />
        ))}
      />
    </div>
  );
};
