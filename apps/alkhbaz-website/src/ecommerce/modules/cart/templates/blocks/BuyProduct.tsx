'use client';

import { BuyNow } from '@/common/organisms/cart/BuyNow';
import { CartComponentProps, TExcludeAddProductToCart } from '../../lib/types/types';
import { ButtonProps } from '@tot/ui';
import { useCallback } from 'react';
import { ButtonWithIconSkeleton } from '@/common';
import { SafeActionCallbacks } from '@/ecommerce/shared';
import { GetComponentProps } from '@/helpers';

type TBuyProductProps = CartComponentProps<
  Omit<ButtonProps, 'onClick'> & {
    params: TExcludeAddProductToCart;
    counterNumber?: number;
    className: string;
    callbacks?: SafeActionCallbacks<unknown, unknown> | undefined;
    blocks?: {
      buyNowProps?: GetComponentProps<typeof BuyNow>;
    };
  }
>;

export const BuyProduct = ({
  addToCart,
  className,
  isLoading,
  params,
  counterNumber,
  cart,
  callbacks,
  blocks,
}: TBuyProductProps) => {
  const onAddProductToCart = useCallback(async () => {
    if (!cart?.id) {
      return;
    }
    await addToCart(
      {
        ...params,
        quantity: counterNumber ?? params?.quantity,
        cartId: cart?.id,
      },
      {
        ...callbacks,
      },
    );
  }, [addToCart, cart?.id, params, callbacks, counterNumber]);
  if (isLoading) {
    return <ButtonWithIconSkeleton bgColor='bg-white' iconTextColor='text-primary' />;
  }
  return (
    <BuyNow className={className} handleBuyNow={onAddProductToCart} {...blocks?.buyNowProps} />
  );
};
