import { useTranslations } from 'next-intl';

import { GDTO } from '@tot/core';
import { Image } from '@tot/ui';

export const CheckoutProductItem = ({ item }: { item: GDTO.ILineItemTypeDTO }) => {
  const t = useTranslations('checkout');

  return (
    <div className='flex gap-3 bg-transparent rounded-lg'>
      <div className='relative'>
        <div className='w-[52px] h-[52px]! rounded-lg overflow-hidden'>
          <Image
            src={item.imageUrl || '/images/no-image.webp'}
            alt={item.product?.name || 'Product'}
            className='rounded'
            imgClassName='w-[52px] h-[52px]!'
            fill
          />
        </div>
        <div className='absolute -top-3 -right-2 bg-primary text-white text-sm font-medium rounded-full w-5 h-5 flex items-center justify-center z-10'>
          x{item?.quantity || 1}
        </div>
      </div>
      <div className='flex-1 flex justify-between min-h-16 items-start gap-2'>
        <h3 className='font-normal text-black text-base'>{item?.name}</h3>
        <div className='flex items-center gap-2 text-nowrap'>
          <span className='text-black font-bold '>
            {(item?.product?.price?.discountAmount?.amount || 0) > 0
              ? `${item?.product?.price?.sale?.amount + ' ' + t('currency')}`
              : `${item?.placedPrice?.amount} ${item.placedPrice?.currency?.code}`}
          </span>
        </div>
      </div>
    </div>
  );
};
