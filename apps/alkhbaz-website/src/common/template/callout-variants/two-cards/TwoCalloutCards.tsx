'use client';

import { ImageCalloutCardProps, ImageCalloutCard } from '@/common/organisms/callout-variants';

interface TwoCalloutCardsProps {
  data: ImageCalloutCardProps[];
}

export const TwoCalloutCards = ({ data }: TwoCalloutCardsProps) => {
  return (
    <div className='flex flex-col lg:flex-row lg:py-8 gap-4 container'>
      {data.map((banner, index) => (
        <ImageCalloutCard
          key={index}
          imgSrc={banner.imgSrc}
          overlayContent={banner.overlayContent}
          wrapperClassName='xl:py-6!'
        />
      ))}
    </div>
  );
};
