import Image from 'next/image';
import { useTranslations } from 'next-intl';

import { GDTO } from '@tot/core';

export type IOrderItemProduct = {
  item: GDTO.ILineItemTypeDTO;
  wrapperClassName?: string;
};

export const OrderItemProduct = ({ item }: { item: GDTO.ILineItemTypeDTO }) => {
  const t = useTranslations('order');

  return (
    <div className='flex gap-3 bg-transparent rounded-lg'>
      <div className='relative'>
        <div className='w-[74] w-max-[74] min-w-[74] h-[74]'>
          <Image
            src={item.imageUrl || '/images/no-image.webp'}
            alt={item.product?.seoInfo?.pageTitle ?? item.name ?? ''}
            className='rounded border border-[#D6D6D6]'
            fill
          />
        </div>
        {/* Quantity Badge */}
        <div className='absolute -top-3 -right-2 bg-primary text-white text-sm font-medium rounded-full w-[22px] h-[22px] flex items-center justify-center z-10'>
          x{item?.quantity || 1}
        </div>
      </div>
      {/* Product Details */}
      <div className='flex-1 flex flex-col justify-between min-h-16'>
        {/* Product Name */}
        <h3 className='font-normal  text-[#000] text-base leading-5 line-clamp-2'>
          {item.product?.seoInfo?.pageTitle ?? item.name}
        </h3>
        {/* Price */}
        <div className='flex items-center gap-2 mt-2'>
          <span className='text-gray-400 '>
            {(item?.product?.price?.discountAmount?.amount || 0) > 0
              ? `${item?.quantity || 1}x ${
                  item?.product?.price?.sale?.amount + ' ' + t('currency')
                }`
              : `${item?.quantity || 1}x ${item?.placedPrice?.amount} ${
                  item.placedPrice?.currency?.code
                }`}
          </span>
        </div>
      </div>
    </div>
  );
};
