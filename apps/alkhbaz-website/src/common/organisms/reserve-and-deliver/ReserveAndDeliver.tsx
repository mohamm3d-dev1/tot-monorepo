'use client';

import { Button } from '@tot/ui';
import { Link } from '@navigation';
import { BannerComponent } from '@/common/molecules';

interface ReserveAndDeliverProps {
  data: {
    title: string;
    description: string;
    button: {
      text: string;
      link: string;
    };
    image: string;
  };
}

export const ReserveAndDeliver = ({ data }: ReserveAndDeliverProps) => {
  return (
    <BannerComponent
      image={{
        src: data.image,
        alt: data.title,
        imgClassName: 'w-full h-full',
      }}
      content={{
        content: () => (
          <div className='container md:w-full inset-0'>
            <div className='absolute top-1/2 -translate-y-1/2 flex w-[200px] md:w-full md:max-w-[612px]'>
              <div>
                <h1 className='text-base lg:text-[48px] font-bold text-white'>{data.title}</h1>
                <h1 className='text-[10px] lg:text-[24px] font-bold text-white my-2 lg:my-6'>
                  {data.description}
                </h1>

                <Button
                  className={`bg-white h-7 lg:h-10 hover:bg-[#d3d0dc] px-6 transition-all font-bold text-xs lg:text-base border border-[#2114521A] shadow-none rounded lg:rounded-lg text-primary`}
                  aria-label={data.button.link}
                  asChild
                >
                  <Link href={data.button.link} prefetch={true}>
                    {data.button.text}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        ),
      }}
      wrapper={{
        className: 'rounded-0 overflow-visible md:overflow-hidden',
      }}
    />
  );
};
