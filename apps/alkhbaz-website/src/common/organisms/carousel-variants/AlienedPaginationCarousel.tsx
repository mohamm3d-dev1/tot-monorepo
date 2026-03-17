import { CarouselComponentProps, CarouselComponent } from '@/common/molecules/carousel';

export const AlienedPaginationCarousel = ({
  items,
  carousel,
  carouselContent,
  carouselItem,
  config,
  slide,
  pagination,
  locale,
}: CarouselComponentProps & { locale: string }) => {
  return (
    <CarouselComponent
      carouselContent={carouselContent}
      carouselItem={carouselItem}
      carousel={carousel}
      pagination={{
        wrapperClassName: 'absolute bottom-0 w-full flex items-center justify-center gap-2',
        prev: {
          ...pagination?.prev,
          buttonClassName: `absolute shadow-none p-0 ${
            locale === 'en' ? 'left-0 ' : 'right-0 rotate-180'
          } bottom-[-30] border-none h-15 items-center justify-center from-white/20 to-transparent text-white transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed`,
        },
        next: {
          ...pagination?.next,
          buttonClassName: `absolute p-0 shadow-none ${
            locale === 'en' ? 'right-0' : 'left-0 rotate-180'
          } bottom-[-30] border-none h-15 items-center justify-center from-white/20 to-transparent text-white transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed`,
        },
      }}
      config={config}
      slide={slide}
      items={items}
    />
  );
};
