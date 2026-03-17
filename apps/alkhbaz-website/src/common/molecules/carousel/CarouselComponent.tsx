'use client';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { Carousel, CarouselContent, CarouselItem, Button } from '@tot/ui';

import { CarouselComponentProps } from './types';
import { useCarouselComponentHelpers } from './helpers';

export const CarouselComponent = ({
  carouselContent,
  carouselItem,
  carousel,
  items = [],
  slide,
  pagination,
  config,
}: CarouselComponentProps) => {
  const { autoScroll, ...restConfig } = config ?? {};
  const { count, current, scrollNext, scrollPrev, scrollTo, setApi } =
    useCarouselComponentHelpers(autoScroll);

  return (
    <Carousel setApi={setApi} {...carousel} {...restConfig}>
      <CarouselContent {...carouselContent}>
        {items.map((node, idx) => (
          <CarouselItem key={idx} {...carouselItem} className={`${carouselItem?.className ?? ''}`}>
            {node}
          </CarouselItem>
        ))}
      </CarouselContent>
      {count > 1 && pagination && (
        <div className={pagination?.wrapperClassName}>
          <Button
            aria-label='prev button'
            onClick={scrollPrev}
            className={
              pagination?.prev?.buttonClassName ?? 'absolute left-2 top-1/2 -translate-y-1/2'
            }
          >
            {pagination?.prev?.children ?? (
              <div className='size-6 md:size-[60px] bg-white/40 text-primary/80 rounded-full backdrop-blur-lg border border-primary/10 flex justify-center items-center'>
                <ChevronLeft className='size-[15px] md:size-10' />
              </div>
            )}
          </Button>

          <Button
            aria-label='next button'
            onClick={scrollNext}
            className={
              pagination?.next?.buttonClassName ?? 'absolute right-2 top-1/2 -translate-y-1/2'
            }
          >
            {pagination?.next?.children ?? (
              <div className='size-6 md:size-[60px] bg-white/40 text-primary/80 rounded-full backdrop-blur-lg border border-primary/10 flex justify-center items-center'>
                <ChevronRight className='size-[15px] md:size-10' />
              </div>
            )}
          </Button>
        </div>
      )}

      {count > 1 && slide ? (
        <div className={`${slide?.wrapperClassName ?? 'flex justify-center gap-2 mt-2'}`}>
          {Array.from({ length: count }).map((_, idx) => (
            <Button
              aria-label='slide'
              key={idx}
              onClick={() => scrollTo(idx)}
              className={`px-0! py-0! ${slide?.className ?? `h-2 w-2 rounded-full transition-all`}
              ${idx === current - 1 ? (slide.activeClassName ? slide.activeClassName : '') : ''}`}
            />
          ))}
        </div>
      ) : null}
    </Carousel>
  );
};
