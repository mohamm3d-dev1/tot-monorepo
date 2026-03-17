'use client';

import React from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselApi, Button, Image } from '@tot/ui';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLocale } from 'next-intl';
import { Link } from '@navigation';

interface SectionProps {
  data: {
    title: string;
    img: string;
    disc: string;
    button: {
      label: string;
      url: string;
    };
  }[];
  backGroundImage?: string;
}

export const TwoAnimationCarousel = ({ data, backGroundImage }: SectionProps) => {
  const locale = useLocale();
  const [imageApi, setImageApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!imageApi) {
      return;
    }

    setCount(imageApi.scrollSnapList().length);
    setCurrent(imageApi.selectedScrollSnap() + 1);

    imageApi.on('select', () => {
      setCurrent(imageApi.selectedScrollSnap() + 1);
    });
  }, [imageApi]);

  React.useEffect(() => {
    if (!imageApi || count <= 1) {
      return;
    }

    const autoScrollInterval = setInterval(() => {
      const nextIndex = current % count;
      imageApi.scrollTo(nextIndex);
    }, 3000);

    return () => {
      clearInterval(autoScrollInterval);
    };
  }, [imageApi, count, current]);

  const scrollTo = (index: number) => {
    imageApi?.scrollTo(index);
  };

  const scrollNext = () => {
    if (imageApi) {
      const nextIndex = current % count;
      imageApi.scrollTo(nextIndex);
    }
  };

  const scrollPrev = () => {
    if (imageApi) {
      const prevIndex = (current - 2 + count) % count;
      imageApi.scrollTo(prevIndex);
    }
  };

  return (
    <div className='relative w-full overflow-hidden aspect-[25/9]'>
      <Image
        src={backGroundImage ?? ''}
        alt='background'
        className={`w-full h-full ${locale === 'en' ? 'scale-x-[-1]' : ''}`}
        imgClassName={`w-full h-full`}
      />
      <div className='absolute top-1/2 -translate-y-1/2 flex w-full h-full'>
        <div className='flex container items-center h-full relative'>
          <div className='w-1/2 relative h-full'>
            {data.map((item, idx) => (
              <div
                key={idx}
                className={`absolute inset-0 flex flex-col justify-center transition-opacity duration-700 ${
                  idx === current - 1 ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              >
                <h1 className='text-base lg:text-[48px] font-bold text-primary'>{item.title}</h1>
                <p className='text-[10px] lg:text-[24px] my-1 lg:my-5 font-bold text-[#05001A]'>
                  {item.disc}
                </p>

                <Button
                  className={`bg-primary flex md:py-5 w-fit hover:bg-[#4d4375] transition-all gap-1 font-bold text-xs lg:text-base rounded-md text-white`}
                  aria-label={item.button.label}
                  asChild
                >
                  <Link href={item.button.url} prefetch={true}>
                    {item.button.label}
                  </Link>
                </Button>
              </div>
            ))}
          </div>

          <Carousel
            className='w-1/2 [&>div]:h-full!'
            opts={{ direction: locale === 'ar' ? 'rtl' : 'ltr', loop: true }}
            setApi={setImageApi}
          >
            <CarouselContent className='mx-0 h-full'>
              {data.map((item, idx) => (
                <CarouselItem key={idx} className='w-full px-0!'>
                  <div
                    className={`w-full h-full transition-opacity duration-700 ${
                      idx === current - 1 ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <Image
                      src={item.img}
                      alt={item.title}
                      className={`w-full h-full ${locale === 'en' ? 'scale-x-[-1]' : ''}`}
                      imgClassName={`w-full h-full object-contain`}
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>

        <Button
          variant='ghost'
          aria-label='Prev image'
          onClick={scrollPrev}
          className={`absolute ${
            locale === 'en' ? 'left-0 ' : 'right-0 rotate-180'
          } top-0 hidden lg:flex border-none h-full w-24 items-center justify-center  from-white/20 to-transparent text-white/40 transition-all duration-200`}
        >
          <div className='size-[60px] bg-white/40 text-primary/80 rounded-full backdrop-blur-lg border border-primary/10 flex justify-center items-center'>
            <ChevronLeft size={40} />
          </div>
        </Button>

        <Button
          variant='ghost'
          aria-label='Next image'
          className={`absolute ${
            locale === 'en' ? 'right-0' : 'left-0 rotate-180'
          } top-0 hidden lg:flex border-none h-full w-24 items-center justify-center  from-white/20 to-transparent text-white/40 transition-all duration-200`}
          onClick={scrollNext}
        >
          <div className='size-[60px] bg-white/40 text-primary/80 rounded-full backdrop-blur-lg border border-primary/10 flex justify-center items-center'>
            <ChevronRight size={40} />
          </div>
        </Button>

        {/* Dots Navigation */}
        <div className='flex items-center justify-center gap-2 md:gap-4 left-1/2 lg:bottom-10 bottom-3 -translate-x-1/2 absolute'>
          {Array.from({ length: count }).map((_, index) => (
            <button
              key={index}
              onClick={() => scrollTo(index)}
              className={`size-[7px] md:size-3.5 rounded-full transition-all duration-200 ${
                index === current - 1 ? 'bg-primary w-3 lg:w-6' : 'bg-primary/30 hover:bg-primary'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
