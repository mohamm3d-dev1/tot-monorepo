import { GetComponentProps } from '@/helpers';
import { Link } from '@/i18n/navigation';
import { Image } from '@tot/ui';
import React from 'react';

type NoResultProps = {
  title?: string;
  description?: string;
  link?: GetComponentProps<typeof Link>;
  img?: GetComponentProps<typeof Image>;
};
export const NoResult = ({ description, title, link, img }: NoResultProps) => {
  return (
    <div className='flex flex-col gap-8 md:gap-12 items-center'>
      <div className='flex flex-col gap-4 md:gap-6 items-center'>
        <Image
          width={187}
          height={155}
          imgClassName='object-cover'
          alt='careers no result'
          src={'/images/noresult.png'}
          {...img}
        />
        <div className='flex flex-col gap-2 items-center text-center'>
          {title && <p className='font-bold text-lg md:text-2xl text-[#404040]'>{title}</p>}
          <p className='text-base md:text-xl text-primary/60 '>{description}</p>
        </div>
      </div>
      <Link
        className='bg-primary w-full md:w-[224px] h-10 hover:bg-primary/80 px-6 transition-all font-bold text-sm lg:text-base rounded-lg text-white flex items-center justify-center'
        prefetch={true}
        href={'/'}
        {...link}
      />
    </div>
  );
};
