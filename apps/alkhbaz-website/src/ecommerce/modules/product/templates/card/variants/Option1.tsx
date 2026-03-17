import { ProductCardO1 } from '@/common';
import { GetComponentProps } from '@/helpers';
import { discountBadge } from '@/helpers/utils';
import { GDTO } from '@tot/core';

export type TProductCardOption1 = {
  item: GDTO.IProductDTO;
  locale: string;
  link: {
    linkTag: any;
    className?: string;
    href: (product: GDTO.IProductDTO) => string;
  };
  deliveryDate: string;
  t: any;
  onNonUser: () => void;
  isAuthenticated: boolean;
  onBuyNow?: () => void;
  blocks?: {
    productCard01?: GetComponentProps<typeof ProductCardO1>;
  };
};
export const Option1 = ({
  item,
  locale,
  link,
  t,
  onNonUser,
  isAuthenticated,
  deliveryDate,
  onBuyNow,
  blocks,
}: TProductCardOption1) => {
  return (
    <ProductCardO1
      product={item}
      key={item?.id}
      wrapperClassName='w-full'
      noImgSrc='/images/no-image.webp'
      link={link}
      deliveryDate={deliveryDate}
      badges={[
        {
          wrapperClassName: 'px-0!',
          text: {
            text: item.isInInventory ? (
              <div className='flex items-center gap-1 md:gap-2 py-1'>
                <span className='w-2 h-2 bg-[#208800] rounded-full' />
                <span className='text-xs'>{t('inStock')}</span>
              </div>
            ) : (
              <div className='flex items-center gap-1 py-1 md:gap-2'>
                <span className='w-2 h-2 bg-[#AC6502] rounded-full' />
                <span className='text-xs'>{t('outOfStock')}</span>
              </div>
            ),
            className: item.isInInventory
              ? 'bg-success-light px-1 md:px-2 rounded text-[#208800]!'
              : 'bg-warning text-[#AC6502]! px-1 md:px-2 rounded',
          },
          position: 'top-right',
        },
        ...(discountBadge(item, t) as any),
      ]}
      onRedirect={onBuyNow}
      wishList={{
        icon: {
          icon: {
            src: '/images/home/best-discounts/icons/heart.svg',
            alt: 'add to wishlist',
          },
          activeIcon: {
            src: '/images/home/best-discounts/icons/active-heart.svg',
            alt: 'remove from wishlist',
          },
        },
        onNonUser,
        isAuthenticated,
        position: 'bottom-left',
        size: 'lg',
      }}
      locale={locale}
      {...blocks?.productCard01}
    />
  );
};
