'use client';
import { Variations } from '@/common';
import { GetComponentProps, mapIProductDTOtoIVariantDTO } from '@/helpers';
import { GDTO } from '@tot/core';

type TProductVariantsProps = {
  itemData?: GDTO.IProductDTO;
  t: any;
  blocks?: {
    variantsProps?: GetComponentProps<typeof Variations>;
    variantsMasterProps?: GetComponentProps<typeof Variations>;
  };
};

export const ProductVariantsDetails = ({ itemData, t, blocks }: TProductVariantsProps) => {
  return (
    <div className='flex gap-3 items-center'>
      <p className='text-gray'>{t('size')}:</p>
      <div className='flex gap-4'>
        {itemData?.hasVariations && itemData.variations?.length && (
          <Variations
            variations={[...itemData.variations, mapIProductDTOtoIVariantDTO(itemData)]}
            selectedVariantsSlugs={[itemData.slug ?? '']}
            {...blocks?.variantsProps}
          />
        )}
        {!itemData?.hasVariations && itemData?.masterVariation && (
          <Variations
            master={itemData.masterVariation}
            selectedVariantsSlugs={[itemData.slug ?? '']}
            {...blocks?.variantsMasterProps}
          />
        )}
      </div>
    </div>
  );
};
