'use client';

import { useCallback, useState } from 'react';

import { GDTO } from '@tot/core';
import { InteractiveIcon } from '@/common';

import { TAddWishList, TRemoveWishList, WishlistComponentProps } from '../../../lib';

import { Loader2 } from 'lucide-react';
import { InteractiveIconOverlayProps } from '@/common/molecules/InteractiveIconOverlay';

type TWishListIconProps = WishlistComponentProps &
  Omit<InteractiveIconOverlayProps, 'onClick' | 'icon'> & {
    params: TAddWishList | TRemoveWishList;
    product: GDTO.IProductDTO;
    icon: {
      icon: InteractiveIconOverlayProps['icon'];
      activeIcon: InteractiveIconOverlayProps['icon'];
    };
    onNonUser: () => void;
    isAuthenticated: boolean;
  };

export const WishListIcon = ({
  addWishListItem,
  product,
  icon,
  overlayClassName,
  position,
  wrapperClassName,
  isLoading,
  params,
  removeWishListItem,
  isAuthenticated,
  onNonUser,
}: TWishListIconProps) => {
  const [inWishList, setInWishList] = useState(product?.inWishlist);
  const wishList = {
    icon,
    overlayClassName,
    position,
    wrapperClassName,
  };

  const handleToggleAddToWishList = useCallback(async () => {
    if (!isAuthenticated) {
      onNonUser();
      return;
    }
    if (inWishList) {
      await removeWishListItem(params, {
        onSuccess: () => {
          setInWishList(false);
        },
      });
    } else {
      await addWishListItem(params, {
        onSuccess: () => {
          setInWishList(true);
        },
      });
    }
  }, [params, addWishListItem, removeWishListItem, inWishList]);

  if (isLoading) {
    return (
      <InteractiveIcon
        {...wishList}
        icon={{
          src: Loader2,
          className: 'animate-spin',
          alt: 'loading',
        }}
      />
    );
  }

  return (
    <InteractiveIcon
      {...wishList}
      icon={inWishList ? wishList.icon.activeIcon : wishList.icon.icon}
      onClick={handleToggleAddToWishList}
    />
  );
};
