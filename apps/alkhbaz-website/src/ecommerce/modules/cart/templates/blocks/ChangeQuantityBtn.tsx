'use client';

import { ButtonProps } from '@tot/ui';

import { GDTO } from '@tot/core';
import { CartComponentProps, TExcludeChangeItemQuantityCart } from '../../lib/types/types';
import { CounterProps, Counter } from '@/common/molecules/Counter';
import { SafeActionCallbacks } from '@/ecommerce/shared';
import { GetComponentProps } from '@/helpers';

type IChangeQuantityBtnProps = CartComponentProps<
  Omit<ButtonProps, 'onClick'> & {
    params: TExcludeChangeItemQuantityCart;
    callbacks?: SafeActionCallbacks<unknown, unknown> | undefined;
    item: GDTO.ILineItemTypeDTO | GDTO.IProductDTO;
    blocks?: {
      counterProps?: GetComponentProps<typeof Counter>;
    };
  } & Omit<CounterProps, 'onValueChange'>
>;

export const ChangeQuantityBtn = ({
  updateItemQuantityInCartAction,
  params,
  cart,
  count,
  icons,
  item,
  buttons,
  callbacks,
  isLoading,
  blocks,
}: IChangeQuantityBtnProps) => {
  const onUpdateItemQuantity = async (count: number) => {
    if (!cart?.id) {
      return;
    }

    await updateItemQuantityInCartAction(
      {
        ...params,
        quantity: count,
        lineItemId: item?.id,
      },
      {
        ...callbacks,
      },
    );
  };

  return (
    <Counter
      isLoading={isLoading}
      buttons={buttons}
      count={count}
      icons={icons}
      onValueChange={onUpdateItemQuantity}
      {...blocks?.counterProps}
    />
  );
};
