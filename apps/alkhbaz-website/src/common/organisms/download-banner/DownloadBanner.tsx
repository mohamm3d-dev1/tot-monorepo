'use client';
import { Image } from '@tot/ui';
import { Link } from '@navigation';
import { BannerComponent } from '@/common/molecules/BannerComponent';
import { useLocale } from 'next-intl';

interface DownloadBannerProps {
  data: {
    image: string;
    title: string;
    description: string;
    images: {
      src: string;
      alt: string;
      link: string;
    }[];
  };
  wrapperClassName?: string;
}

export const DownloadBanner = ({ data, wrapperClassName }: DownloadBannerProps) => {
  const locale = useLocale();

  return (
    <div className={`container ${wrapperClassName}`}>
      <BannerComponent
        image={{
          src: data.image,
          alt: data.title,
          imgClassName: 'w-full h-full object-cover',
          className: `w-full h-full object-cover lg:h-auto ${locale === 'en' ? 'scale-x-[-1]' : ''}`,
        }}
        wrapper={{
          className: 'rounded-sm lg:rounded-2xl overflow-hidden min-h-[130px] max-h-[300px]',
        }}
        content={{
          content: () => (
            <div className='flex flex-col justify-center h-full w-full px-5 lg:px-36 text-white'>
              <h1 className='lg:text-[24px] text-sm font-bold'>{data.title}</h1>
              <h1 className='text-xs lg:text-base my-2 lg:mb-6 w-[180px] lg:w-full'>
                {data.description}
              </h1>
              <div className='flex gap-2 lg:gap-4'>
                {data.images.map((image, index) => (
                  <Link key={index} href={image.link} aria-label={image.alt} prefetch={true}>
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={200}
                      height={62}
                      imgClassName='w-[77px] h-[24px] lg:w-[200px] lg:h-[62px]'
                    />
                  </Link>
                ))}
              </div>
            </div>
          ),
        }}
      />
    </div>
  );
};
