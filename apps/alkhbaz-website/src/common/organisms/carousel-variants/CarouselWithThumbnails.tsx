'use client';

import { useState } from 'react';

import { Button, Image } from '@tot/ui';
import { CarouselComponent } from '@/common/molecules';
import { BadgeProps, Badge } from '@/common/atoms/Badge';

interface CarouselWithThumbnailsProps {
  mainImage: {
    src: string;
    className?: string;
    alt?: string;
    wrapperClassName?: string;
  };
  thumbnails?: {
    items: string[];
    className?: string;
    alt?: string;
    selectedClassName?: string;
  };
  badges?: BadgeProps[];
  wrapperClassName?: string;
  locale?: string;
  noImage: string;
  orientation?: 'horizontal' | 'vertical';
  overlay?: React.ReactNode;
}

export function CarouselWithThumbnails({
  mainImage,
  thumbnails,
  badges,
  wrapperClassName,
  locale,
  noImage,
  overlay,
}: CarouselWithThumbnailsProps) {
  const [selectedImage, setSelectedImage] = useState(mainImage.src);

  return (
    <div className={`flex gap-4 ${wrapperClassName}`}>
      {thumbnails && (
        <div className='flex flex-col'>
          <CarouselComponent
            items={thumbnails.items.map((thumb, index) => (
              <Button
                key={index}
                aria-label='thumbnail'
                variant='ghost'
                onClick={() => setSelectedImage(thumb)}
                className={`relative w-[70px] p-0 h-[70px] rounded-lg shadow-none overflow-hidden border-[2.5px] transition-all ${thumbnails.className} ${
                  selectedImage === thumb
                    ? `border-primary ${thumbnails.selectedClassName}`
                    : 'border-white/30 hover:border-white/50'
                }`}
              >
                <Image
                  src={thumb || noImage}
                  fill
                  className='w-full h-full object-cover'
                  imgClassName='w-full h-full'
                  alt={thumbnails.alt ?? 'thumbnail'}
                />
              </Button>
            ))}
            carousel={{
              className: 'w-fit',
              orientation: 'vertical',
            }}
            carouselContent={{
              className:
                'flex flex-col gap-3 w-fit max-h-96 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] -mt-0',
            }}
            carouselItem={{
              className: 'basis-1/4 p-0 w-[70px] h-[70px]',
            }}
            config={{
              opts: {
                direction: locale ? (locale === 'en' ? 'ltr' : 'rtl') : 'ltr',
                loop: false,
              },
              autoScroll: false,
            }}
            pagination={undefined}
            slide={undefined}
          />
        </div>
      )}
      <div className='flex-1 relative' key={selectedImage}>
        {badges?.map((badge, index) => (
          <Badge key={index} {...badge} />
        ))}

        <div className='relative w-full h-full'>
          <Image
            src={selectedImage || noImage}
            imgClassName={`w-full h-full rounded-xl object-cover ${mainImage.className}`}
            className={`w-full h-full  ${mainImage.wrapperClassName}`}
            priority
            alt={mainImage.alt ?? 'main-image'}
          />
          {overlay && (
            <div className='absolute inset-0 z-50 pointer-events-none flex items-center justify-center'>
              {overlay}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
