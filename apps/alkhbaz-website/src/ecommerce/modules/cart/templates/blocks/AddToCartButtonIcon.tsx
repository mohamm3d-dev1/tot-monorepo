'use client';
import { ButtonProps } from '@tot/ui';
import { CartComponentProps, TExcludeAddProductToCart } from '../../lib/types/types';
import { useCallback } from 'react';
import { ButtonWithIconSkeleton } from '@/common';
import { AddToCartIcon } from '@/common/organisms/cart/AddToCartIcon';
import { SafeActionCallbacks } from '@/ecommerce/shared';
import { GetComponentProps } from '@/helpers';

type IAddItemToCartBtnIconProps = CartComponentProps<
  Omit<ButtonProps, 'onClick'> & {
    params: TExcludeAddProductToCart;
    countNumber?: number;
    className: string;
    callbacks?: SafeActionCallbacks<unknown, unknown> | undefined;
    blocks?: {
      addToCartBtnProps?: GetComponentProps<typeof AddToCartIcon>;
    };
  }
>;
export const AddToCartButtonIcon = ({
  addToCart,
  params,
  className,
  cart,
  countNumber,
  callbacks,
  isLoading,
  blocks,
}: IAddItemToCartBtnIconProps) => {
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
  }, [addToCart, cart?.id, params, callbacks, countNumber]);
  if (isLoading) {
    return (
      <ButtonWithIconSkeleton
        bgColor='bg-primary rounded-xl! mx-auto'
        iconTextColor='text-white '
        textClass='hidden'
        wrapperClass='w-[25%]! flex items-center justify-center'
      />
    );
  }
  return (
    <AddToCartIcon
      className={className}
      handleAddToCart={onAddProductToCart}
      {...blocks?.addToCartBtnProps}
    />
  );
};
