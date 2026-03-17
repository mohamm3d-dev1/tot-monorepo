'use client';

import { ReactNode, useState } from 'react';
import { Heart } from 'lucide-react';
import { GDTO } from '@tot/core';
import { cn } from '../../../../utils';
import { Button, GrowSpinner } from '../../../../common';
import { useWishlistLogic } from '../actions/add-to-wishlist';

type StatusType = 'success' | 'error' | 'loading' | undefined;

export interface IFavoriteFormProps {
  product: GDTO.IProductDTO;
  className?: string;
  color?: string;
}

export const AddToWishlist = ({ product, className, color }: IFavoriteFormProps) => {
  const [status, setStatus] = useState<{ status: StatusType; trace: any } | undefined>();
  const { handleWishlistAction, session } = useWishlistLogic();

  const onSubmit = async (productId: string) => {
    setStatus({ status: 'loading', trace: undefined });
    const result = await handleWishlistAction(product);
    setStatus(result);
  };

  return (
    <Button
      disabled={status?.status === 'loading'}
      aria-label="add to wishlist"
      className={cn('cursor-pointer', className)}
      onClick={() => onSubmit(product.id)}
      variant="ghost"
    >
      {status?.status === 'loading' ? (
        <GrowSpinner className="size-4" />
      ) : (
        <Heart
          fill={product?.inWishlist ? (color ? color : 'var(--color-black)') : 'none'}
          color={color ?? 'var(--color-black)'}
        />
      )}
    </Button>
  );
};
