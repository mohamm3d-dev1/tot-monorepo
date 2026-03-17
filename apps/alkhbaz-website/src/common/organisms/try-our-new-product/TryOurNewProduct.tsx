'use client';

import { CalloutBlock } from '@/common/molecules';
import { Link } from '@/i18n/navigation';
import { Button, Image } from '@tot/ui';

interface TryOurNewProductProps {
  data: {
    title: string;
    productName: string;
    orderItNow: string;
    image?: string;
    features: {
      img: string;
      text: string;
    }[];
    buyNowButton: string;
    discoverMoreButton: string;
  };
}

export const TryOurNewProduct = ({ data }: TryOurNewProductProps) => {
  const hasImage = !!data.image;

  return (
    <div className='px-4 lg:p-0'>
      <CalloutBlock
        wrapper={{
          className: `flex flex-col lg:flex-row gap-4 mb-4 mt-0 lg:my-8 container p-4 rounded-2xl! lg:rounded-none bg-[#DED5FF] lg:bg-transparent`,
        }}
        content={{
          content: () => (
            <div
              className={`flex flex-col lg:flex-row gap-4 w-full ${
                !hasImage && 'bg-[#DED5FF] lg:bg-transparent'
              }`}
            >
              {/* Content Panel */}
              <div
                className={`rounded-2xl flex items-center lg:p-11 lg:w-1/2 ${
                  !hasImage ? 'lg:bg-[#DED5FF] py-5' : 'bg-[#DED5FF]'
                }`}
              >
                <div className='gap-2 lg:gap-4 flex items-center lg:items-start flex-col text-primary w-full'>
                  <p className='font-bold text-lg md:text-[40px]'>{data.title}</p>
                  <p className='font-bold text:sm text-center md:text-start md:text-[24px]'>
                    {data.productName} .. {data.orderItNow}
                  </p>
                  <div className='flex w-full justify-center items-center gap-2'>
                    {data.features.map((feature, index) => (
                      <div
                        key={index}
                        className='flex items-center md:gap-3 gap-1 text-[24px] lg:w-1/2'
                      >
                        <Image
                          src={feature.img}
                          alt={feature.text}
                          width={40}
                          height={40}
                          className='size-[18px] lg:size-10 rounded overflow-hidden'
                        />
                        <p className='text-sm lg:text-lg'>{feature.text}</p>
                      </div>
                    ))}
                  </div>
                  <div className='flex md:gap-4 gap-2 mt-4 lg:mt-0'>
                    <Button
                      className={`bg-primary flex md:py-5 hover:bg-[#4d4375] px-6 text-xs lg:text-base transition-all font-bold rounded-lg text-white`}
                      aria-label={data.buyNowButton}
                      asChild
                    >
                      <Link href={'/product/تورتة شيكوليت شيري 24 سم'} prefetch={true}>
                        {data.buyNowButton}
                      </Link>
                    </Button>
                    <Button
                      className={`bg-white flex md:py-5 border-[#2114521A] hover:bg-[#d3d0dc] px-6 text-xs lg:text-base transition-all font-bold border shadow-none rounded-lg text-primary`}
                      aria-label={data.discoverMoreButton}
                      asChild
                    >
                      <Link href={'/list'} prefetch={true}>
                        {data.discoverMoreButton}
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>

              {hasImage && (
                <div className='rounded-2xl overflow-hidden lg:w-1/2 h-[310px] lg:h-[400px]'>
                  <Image
                    src={data.image!}
                    alt={data.productName}
                    className='h-full'
                    imgClassName='h-full object-cover'
                  />
                </div>
              )}
            </div>
          ),
          WrapperClassName: () => 'relative',
        }}
      />
    </div>
  );
};
