'use client';

import { memo } from 'react';
import { WishlistFactory } from './WishlistFactory';
import { useWishList, WishlistFactoryConfiguration, WishlistManagerProps } from './lib';

function WishlistManagerComponent({ template, locale, wishListId }: WishlistManagerProps) {
  const { addWishListItem, removeWishListItem, requestDefaultWishListCall, isLoading } =
    useWishList();

  const {
    option: templateOption,
    variant: { option: variantOption, props: variantProps },
  } = template;

  const enhancedProps: WishlistFactoryConfiguration['variant']['props'] = {
    ...variantProps,
    addWishListItem,
    requestDefaultWishListCall,
    isLoading,
    locale,
    removeWishListItem,
    wishListId,
  };

  return (
    <WishlistFactory
      config={
        {
          option: templateOption,
          variant: {
            option: variantOption,
            props: enhancedProps,
          },
        } as WishlistFactoryConfiguration
      }
    />
  );
}
export const WishlistManager = memo(WishlistManagerComponent);
