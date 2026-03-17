import { WishlistManager } from '@/ecommerce/modules/wishlist';
import { GetComponentProps } from '@/helpers';
import { GDTO } from '@tot/core';
import { RichHtml } from '@tot/ui';
import React from 'react';

type TProductInventoryProps = {
  t: any;
  itemData?: GDTO.IProductDTO;
  blocks: {
    WishlistManager: GetComponentProps<typeof WishlistManager>;
  };
};

export const ProductInventoryDetails = ({ itemData, t, blocks }: TProductInventoryProps) => {
  return (
    <React.Fragment>
      <div className='flex justify-between items-center'>
        <div className='flex md:items-center gap-3 flex-col md:flex-row'>
          <p className='bg-yellow/40 font-bold w-fit px-3 text-primary rounded-lg size-8 flex items-center justify-center'>
            {itemData?.category?.seoInfo?.pageTitle || itemData?.category?.name}
          </p>
          <p className='text-black md:text-3xl text-2xl font-bold'>
            {itemData?.seoInfo?.pageTitle || itemData?.name}
          </p>
        </div>
        <WishlistManager {...blocks?.WishlistManager} />
      </div>
      {itemData?.description && (
        <p className='text-gray'>
          <RichHtml content={itemData?.description} />
        </p>
      )}
      <div className='flex gap-3'>
        <p className='text-gray'>{t('availableQuantity')}</p>
        <p className='text-success font-bold'>
          {itemData?.inventoryAvailableQuantity ?? 5} {t('items')}
        </p>
      </div>
    </React.Fragment>
  );
};
