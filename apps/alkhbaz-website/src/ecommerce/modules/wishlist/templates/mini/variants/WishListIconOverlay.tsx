'use client';

import { useCallback, useState } from 'react';

import { InteractiveIconOverlay } from '@/common';
import { GDTO } from '@tot/core';

import { TAddWishList, TRemoveWishList, WishlistComponentProps } from '../../../lib';
import { Loader2 } from 'lucide-react';
import { InteractiveIconOverlayProps } from '@/common/molecules/InteractiveIconOverlay';
import { useRouter } from '@navigation';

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
export const WishListIconOverlay = ({
  addWishListItem,
  product,
  icon,
  overlayClassName,
  position,
  requestDefaultWishListCall,
  wrapperClassName,
  isLoading,
  params,
  isAuthenticated,
  onNonUser,
  removeWishListItem,
}: TWishListIconProps) => {
  const [inWishList, setInWishList] = useState(product?.inWishlist);
  const router = useRouter();
  const wishList = {
    icon,
    overlayClassName,
    position,
    wrapperClassName,
  };

  const handleToggleAddToWishList = async () => {
    if (!isAuthenticated) {
      onNonUser();
      return;
    }
    if (inWishList) {
      await removeWishListItem(params, {
        onSuccess: () => {
          setInWishList(false);
          router.refresh();
        },
      });
    } else {
      await addWishListItem(params, {
        onSuccess: () => {
          setInWishList(true);
          router.refresh();
        },
      });
    }
  };

  if (isLoading) {
    return (
      <InteractiveIconOverlay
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
    <InteractiveIconOverlay
      {...wishList}
      icon={inWishList ? wishList.icon.activeIcon : wishList.icon.icon}
      onClick={handleToggleAddToWishList}
    />
  );
};
