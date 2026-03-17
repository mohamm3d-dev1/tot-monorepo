'use client';
import { useCallback } from 'react';
import { ButtonProps } from '@tot/ui';
import { CartComponentProps, TExcludeAddProductToCart } from '../../lib/types/types';
import { AddToCart } from '@/common/organisms/cart/AddToCart';
import { ButtonWithIconSkeleton } from '@/common';
import { SafeActionCallbacks } from '../../../../shared';
import { GetComponentProps } from '@/helpers';

type IAddItemToCartBtnProps = CartComponentProps<
  Omit<ButtonProps, 'onClick'> & {
    params: TExcludeAddProductToCart;
    countNumber?: number;
    className: string;
    callbacks?: SafeActionCallbacks<unknown, unknown> | undefined;
    blocks?: {
      addToCartProps?: GetComponentProps<typeof AddToCart>;
    };
  }
>;
export const AddItemToCartBtn = ({
  addToCart,
  params,
  className,
  cart,
  countNumber,
  isLoading,
  callbacks,
  blocks,
}: IAddItemToCartBtnProps) => {
  const onAddProductToCart = useCallback(async () => {
    if (!cart?.id) {
      return;
    }
    await addToCart(
      {
        ...params,
        quantity: countNumber ?? params?.quantity,
        cartId: cart?.id,
      },
      {
        ...callbacks,
      },
    );
  }, [addToCart, cart?.id, params, countNumber, callbacks]);
  if (isLoading) {
    return <ButtonWithIconSkeleton bgColor='bg-primary' iconTextColor='text-white' />;
  }
  return (
    <AddToCart
      className={className}
      handleAddToCart={onAddProductToCart}
      {...blocks?.addToCartProps}
    />
  );
};
