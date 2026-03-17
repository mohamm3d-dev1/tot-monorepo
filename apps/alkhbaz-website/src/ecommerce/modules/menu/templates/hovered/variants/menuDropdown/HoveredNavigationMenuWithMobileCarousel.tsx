'use client';

import { ChevronDown, ChevronLeft, ChevronUp } from 'lucide-react';

import { Link } from '@navigation';
import { Image } from '@tot/ui';

import { MenuComponentProps, TNavMenu } from '../../../../lib';
import {
  HoveredNavigationMenu,
  HoveredNavigationMenuProps,
  NavigationMenuCarousel,
} from '@/common';
import { GetComponentProps } from '@/helpers';

type HoveredNavigationMenuWithMobileCarousel = MenuComponentProps & {
  dataSource?: TNavMenu[];
  menuCarousel?: Omit<GetComponentProps<typeof NavigationMenuCarousel>, 'items'>;
  hoveredNavigationMenu?: Omit<GetComponentProps<typeof HoveredNavigationMenu>, 'items'>;
};
export function HoveredNavigationMenuWithMobileCarousel({
  dataSource = [],
  locale,
  hoveredNavigationMenu,
  menuCarousel,
}: HoveredNavigationMenuWithMobileCarousel) {
  const newItems: HoveredNavigationMenuProps['items'] = dataSource?.map((item) => {
    return {
      label: (isHovered) => (
        <Link
          href={item.url}
          className={`flex text-primary relative items-center font-semibold bg-transparent h-10 lg:h-16 rounded-none after:absolute after:w-full after:bottom-0 after:h-1 after:content-[" "] after:rounded-t-full after:transition-all after:duration-300 group  hover:after:bg-[#C89F70] ${isHovered ? 'after:bg-[#C89F70]' : 'after:bg-transparent text-nowrap'}`}
          prefetch={true}
        >
          {item.label}
          {item?.children &&
            item?.children?.links?.length > 0 &&
            (isHovered ? <ChevronUp /> : <ChevronDown />)}
        </Link>
      ),
      children:
        item?.children && item?.children?.links?.length > 0 ? (
          <>
            <div className='flex flex-col w-1/2'>
              <p className='font-bold mb-4 text-[1.25rem] w-fit text-primary '>
                {item.children?.label}
              </p>
              {item.children?.links.map((button, index) => (
                <Link
                  key={index}
                  href={button.url}
                  className='text-base px-4 py-2 flex justify-between items-center hover:bg-[#2114521A] rounded-md text-[#05001ACC] font-bold transition-colors duration-300 '
                  prefetch={true}
                >
                  {button.label}
                  <ChevronLeft className='ltr:rotate-180' />
                </Link>
              ))}
            </div>

            <Image
              className='w-1/2 rounded-lg overflow-hidden'
              imgClassName='w-full h-full'
              src={item.img ?? '/images/home/best-discounts/1.webp'}
              alt={item.children?.label}
            />
          </>
        ) : null,
    };
  });

  return (
    <>
      <div className='hidden md:flex items-center justify-center container'>
        <HoveredNavigationMenu items={newItems} {...hoveredNavigationMenu} />
      </div>
      <div className='flex md:hidden container justify-center'>
        <NavigationMenuCarousel items={dataSource} locale={locale} {...menuCarousel} />
      </div>
    </>
  );
}
