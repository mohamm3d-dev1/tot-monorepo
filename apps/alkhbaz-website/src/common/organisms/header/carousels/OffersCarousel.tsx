'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CarouselComponent } from '@/common/molecules';

interface OffersCarouselProps {
  items: string[];
  locale: string;
}

export const OffersCarousel = ({ items, locale }: OffersCarouselProps) => {
  return (
    <div className='flex items-center'>
      <CarouselComponent
        items={items}
        carousel={{
          className: 'lg:w-[500px] w-full flex justify-center items-center relative',
        }}
        config={{
          opts: {
            loop: true,
          },
          autoScroll: true,
        }}
        pagination={{
          prev: {
            buttonClassName: `absolute p-0 md:top-0 -top-[9px] ${locale === 'en' ? 'rotate-180 left-0' : 'right-0'}`,
            children: <ChevronRight size={24} />,
          },
          next: {
            buttonClassName: `absolute md:top-0 -top-[9px] p-0 ${locale === 'en' ? 'rotate-180 right-0' : 'left-0'}`,
            children: <ChevronLeft size={24} />,
          },
        }}
        carouselContent={{
          dir: 'ltr',
        }}
        carouselItem={{
          className: 'text-center basis-full pl-0 text-xs lg:text-base',
        }}
      />
    </div>
  );
};
