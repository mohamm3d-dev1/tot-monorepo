'use client';

import { useLocale } from 'next-intl';

import { Link } from '@navigation';
import { Button } from '@tot/ui';

import { CarouselComponent, BannerComponent } from '../molecules';

interface SectionProps {
  title: string;
  subtitle?: string;
  buttonText: string;
  buttonLink: string;
  image: string;
}

interface CarouselProps {
  sections: SectionProps[];
}

export const Hero = ({ sections }: CarouselProps) => {
  const locale = useLocale();
  return (
    <CarouselComponent
      carouselContent={{ className: 'w-full mx-0' }}
      carouselItem={{ className: 'w-full !px-0' }}
      pagination={{
        prev: {
          buttonClassName: `absolute ${
            locale === 'en' ? 'left-0 ' : 'right-0 rotate-180'
          } top-0 hidden lg:flex border-none h-full w-24 items-center justify-center  from-white/20 to-transparent text-white/40 transition-all duration-200 shadow-none`,
        },
        next: {
          buttonClassName: `absolute ${
            locale === 'en' ? 'right-0' : 'left-0 rotate-180'
          } top-0 hidden lg:flex border-none h-full w-24 items-center justify-center  from-white/20 to-transparent text-white/40 transition-all duration-200 shadow-none`,
        },
      }}
      config={{
        opts: { direction: locale === 'ar' ? 'rtl' : 'ltr', loop: true },
        autoScroll: true,
      }}
      slide={{
        wrapperClassName:
          'flex items-center justify-center gap-1 lg:gap-2 left-1/2 lg:bottom-10 bottom-3 -translate-x-1/2 absolute',
        className: `size-1.5 lg:size-3 rounded-full transition-all duration-200 bg-primary/30 hover:bg-primary`,
        activeClassName: 'bg-primary w-3 lg:w-6',
      }}
      items={sections.map((item, idx) => (
        <BannerComponent
          key={idx}
          image={{
            src: item.image,
            alt: item.title,
            className: `w-full h-full ${locale === 'en' ? 'scale-x-[-1]' : ''}`,
            imgClassName: 'w-full h-full',
            priority: true,
          }}
          ratio={{ mobile: 'aspect-[25/9]', desktop: 'aspect-[25/9]' }}
          wrapper={{
            className: 'relative w-full overflow-hidden  rounded-none',
          }}
          content={{
            content: () => (
              <div className='container md:w-full inset-0'>
                <div className='absolute top-1/2 -translate-y-1/2 flex w-[200px] md:w-full md:max-w-[430px]'>
                  <div>
                    <h1 className='md:text-[40px] 2xl:text-[60px] font-bold text-white'>
                      {item.title}
                    </h1>
                    <Button
                      asChild
                      className={`bg-white h-7 text-xs lg:h-10 lg:text-base hover:bg-[#d3d0dc] w-[100px] lg:w-[140px] mt-2 lg:mt-6 transition-all font-bold border border-[#2114521A] shadow-none rounded-sm lg:rounded-lg text-primary`}
                      aria-label={item.buttonText}
                    >
                      <Link href={item.buttonLink} prefetch={true}>
                        {item.buttonText}
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            ),
          }}
        />
      ))}
    />
  );
};
