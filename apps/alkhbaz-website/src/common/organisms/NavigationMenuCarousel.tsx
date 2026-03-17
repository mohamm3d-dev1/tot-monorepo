'use client';

import { CarouselComponent } from '@/common/molecules';
import { GetComponentProps } from '@/helpers';
import { Link } from '@navigation';

interface NavigationMenuCarouselProps {
  items: {
    label: string;
    url: string;
    img?: string;
    children?: {
      label: string;
      img?: string;
      links: { label: string; url: string }[];
    };
  }[];
  locale: string;
  carousel?: GetComponentProps<typeof CarouselComponent>;
}

export const NavigationMenuCarousel = ({
  items,
  locale,
  carousel,
}: NavigationMenuCarouselProps) => {
  return (
    <CarouselComponent
      items={items.map((item, index) => (
        <Link
          href={item.url}
          className={`flex text-primary relative items-center text-sm font-semibold bg-transparent h-10 rounded-none after:absolute after:w-full after:bottom-0 after:h-1 after:content-[" "] after:rounded-t-full after:transition-all after:duration-300 after:bg-transparent`}
          prefetch={true}
          key={index}
        >
          {item.label}
        </Link>
      ))}
      carousel={{
        className: 'w-full',
        opts: { direction: locale === 'en' ? 'ltr' : 'rtl', loop: false },
      }}
      carouselContent={{
        className: '-ml-4 flex justify-between',
      }}
      carouselItem={{
        className: 'basis-auto pl-4',
      }}
      config={{
        autoScroll: false,
      }}
      {...carousel}
    />
  );
};
