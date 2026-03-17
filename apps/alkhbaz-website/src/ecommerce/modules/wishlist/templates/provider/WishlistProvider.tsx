'use client';

import { useAppStore } from '@tot/ui';
import { useEffect } from 'react';

import { WishlistComponentProps } from '../../lib';

export type WishlistProviderProps = WishlistComponentProps & {
  onLoad?: (wishListId: string) => void;
};

export const WishlistProvider = ({
  onLoad,
  wishListId,
  requestDefaultWishListCall,
}: WishlistProviderProps) => {
  const { changeDefaultWishlist, storeWishlistId } = useAppStore((state) => ({
    storeWishlistId: state.wishlist.default,
    changeDefaultWishlist: state.wishlist.changeDefaultWishlist,
  }));

  useEffect(() => {
    const fetchWishList = async () => {
      const { data, serverError, validationErrors } = await requestDefaultWishListCall();
      if (serverError || validationErrors || data?.error) return;
      else {
        changeDefaultWishlist(data?.data);
        onLoad?.(data?.data);
      }
    };

    if (!wishListId || !storeWishlistId) fetchWishList();
  }, [wishListId, storeWishlistId, requestDefaultWishListCall, changeDefaultWishlist, onLoad]);

  return null;
};
