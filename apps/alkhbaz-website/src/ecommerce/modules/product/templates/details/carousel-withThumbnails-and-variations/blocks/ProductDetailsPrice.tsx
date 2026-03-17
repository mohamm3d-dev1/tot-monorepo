import { GDTO } from '@tot/core';
import React from 'react';

type TProductPriceProps = {
  itemData?: GDTO.IProductDTO;
};
export const ProductDetailsPrice = ({ itemData }: TProductPriceProps) => {
  return (
    <div className='flex items-center gap-3 my-3 lg:text-3xl text-sm font-extrabold'>
      {itemData?.price?.discountAmount && itemData?.price.discountAmount.amount > 0 ? (
        <>
          <span className='text-primary font-extrabold'>
            {itemData?.price.actual?.formattedAmount}
          </span>
          <del className='text-base font-medium text-[#4F4F4F]'>
            {itemData?.price.list?.formattedAmount}
          </del>
        </>
      ) : (
        <span className='text-3xl text-primary font-extrabold'>
          {itemData?.price?.list?.formattedAmount}
        </span>
      )}
    </div>
  );
};
