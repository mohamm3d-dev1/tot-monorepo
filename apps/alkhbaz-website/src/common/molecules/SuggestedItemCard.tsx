'use client';

import { GetComponentProps } from '@/helpers/types-utils';
import { Image } from '@tot/ui';

export interface SuggestedItemCardProps {
  image: GetComponentProps<typeof Image>;
  wrapperClassName?: string;
  actionSection?: React.ReactNode;
  content: {
    wrapperClassName?: string;
    title: {
      title: string;
      className?: string;
    };
    price: {
      price: string;
      className?: string;
    };
  };
  itemId: string;
}

export const SuggestedItemCard = ({
  image,
  content,
  wrapperClassName = '',
  actionSection,
}: SuggestedItemCardProps) => {
  return (
    <div
      className={`bg-white flex rounded-2xl p-3 gap-3 h-full overflow-hidden shadow-sm border border-gray-100 ${wrapperClassName}`}
    >
      <Image
        {...image}
        className='flex justify-center items-center'
        imgClassName='w-[60px] h-[48px] rounded-lg object-cover'
      />

      <div className={`flex items-center w-full justify-between`}>
        <div className={`flex flex-col gap-1 ${content.wrapperClassName}`}>
          <p className={`font-bold text-sm md:text-base text-primary ${content.title.className}`}>
            {content.title.title}
          </p>
          <p className={`font-bold text-primary text-sm md:text-base ${content.price.className}`}>
            {content.price.price}
          </p>
        </div>
        {actionSection}
      </div>
    </div>
  );
};
