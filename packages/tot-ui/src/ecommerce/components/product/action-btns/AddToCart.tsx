'use client';
import React, { useState } from 'react';
import { ShoppingCart } from 'lucide-react';
import { Button, GrowSpinner } from '../../../../common';
import { useAddToCartLogic } from '../actions/add-to-cart';
import { cn } from '../../../../utils';
import { GDTO } from '@tot/core';

export const AddToCart = ({
  product,
  radius,
  count,
  className,
  children,
  variant,
  disabledControl = 'availableQuantity',
}: {
  product: GDTO.IProductDTO;
  radius?: 'sm' | 'md' | 'lg' | 'none' | 'full' | null | undefined;
  className?: string;
  children?: React.ReactNode;
  variant?: 'default' | 'ghost' | 'link' | 'outline';
  count?: number;
  disabledControl?: 'availableQuantity' | 'quantityInStock';
}) => {
  const [loading, setLoading] = useState(false);
  const { handleAddToCart, t } = useAddToCartLogic();

  const onAddToCart = async () => {
    setLoading(true);
    await handleAddToCart(product, count);
    setLoading(false);
  };
  const disabled =
    disabledControl === 'availableQuantity'
      ? product.availabilityData?.availableQuantity <= 0
      : product.isInInventory === false;
  return (
    <Button
      aria-label={t('addToCart')}
      title={t('addToCart')}
      variant={variant || 'ghost'}
      className={className}
      radius={radius}
      onClick={onAddToCart}
      disabled={disabled || loading}
    >
      {loading ? (
        <GrowSpinner className="size-5" />
      ) : children ? (
        children
      ) : (
        <ShoppingCart size={20} className={cn('text-primary-300')} />
      )}
    </Button>
  );
};
